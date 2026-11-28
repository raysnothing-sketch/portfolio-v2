import { cacheLife, cacheTag } from "next/cache";
import { desc } from "drizzle-orm";

import { db } from "@/lib/db";
import { projects as projectsTable, type ProjectRow } from "@/lib/db/schema";
import { getGithubRepos, type GithubRepo } from "@/lib/github";
import type { Locale } from "@/lib/i18n/config";
import type {
  Accent,
  CategoryKey,
  Project,
  ProjectGroup,
  ProjectProof,
  ProjectStatus,
} from "@/lib/types";

const ACCENTS: Accent[] = ["violet", "cyan", "lime", "gold"];

const CATEGORY_KEYS: CategoryKey[] = [
  "ai",
  "security",
  "education",
  "commerce",
  "institutional",
  "content",
  "openSource",
  "product",
];

const PROJECT_GROUPS: ProjectGroup[] = ["featured", "other", "exploration"];
const PROJECT_STATUSES: ProjectStatus[] = ["live", "in-progress", "exploration", "archived"];

const ACRONYMS = new Set([
  "ai",
  "api",
  "cms",
  "css",
  "db",
  "gdpr",
  "html",
  "ia",
  "js",
  "llm",
  "saas",
  "sql",
  "ts",
  "ugc",
  "ui",
  "ux",
  "wasm",
]);

/** "ai-ugc-studio" -> "AI UGC Studio" */
function titleize(slug: string): string {
  return slug
    .split(/[-_.]/)
    .filter(Boolean)
    .map((part) =>
      ACRONYMS.has(part.toLowerCase())
        ? part.toUpperCase()
        : part.charAt(0).toUpperCase() + part.slice(1),
    )
    .join(" ");
}

function parseStack(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string").slice(0, 6);
  } catch {
    return [];
  }
}

function normalizeAccent(value: string | null | undefined, fallback: Accent): Accent {
  return value === "violet" || value === "cyan" || value === "lime" || value === "gold"
    ? value
    : fallback;
}

function normalizeCategory(value: string | null | undefined): CategoryKey {
  return CATEGORY_KEYS.includes(value as CategoryKey) ? (value as CategoryKey) : "product";
}

function normalizeGroup(value: string | null | undefined, featured: boolean): ProjectGroup {
  if (PROJECT_GROUPS.includes(value as ProjectGroup)) return value as ProjectGroup;
  return featured ? "featured" : "other";
}

function normalizeStatus(value: string | null | undefined): ProjectStatus {
  return PROJECT_STATUSES.includes(value as ProjectStatus) ? (value as ProjectStatus) : "live";
}

function parseStringList(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string").slice(0, 8);
  } catch {
    return [];
  }
}

function pickLocalized(
  locale: Locale,
  fr: string | null | undefined,
  en: string | null | undefined,
  de: string | null | undefined,
  fallback = "",
): string {
  const enValue = en ?? fr ?? fallback;
  const deValue = de ?? en ?? fr ?? fallback;
  if (locale === "de") return deValue;
  if (locale === "fr") return fr ?? en ?? fallback;
  return enValue;
}

function pickLocalizedList(
  locale: Locale,
  fr: string | null | undefined,
  en: string | null | undefined,
  de: string | null | undefined,
): string[] {
  const enValue = en ?? fr;
  const deValue = de ?? en ?? fr;
  if (locale === "de") return parseStringList(deValue);
  if (locale === "fr") return parseStringList(fr ?? enValue);
  return parseStringList(enValue);
}

function pickTagline(row: ProjectRow | undefined, locale: Locale, fallback: string | null): string {
  if (!row) return fallback ?? "Projet open source.";
  return pickLocalized(locale, row.tagline, row.taglineEn, row.taglineDe, fallback ?? "Projet open source.");
}

function parseProofs(value: string | null | undefined): ProjectProof[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
      .map((item) => {
        const kind =
          item.kind === "repo" ||
          item.kind === "live" ||
          item.kind === "case-study" ||
          item.kind === "article" ||
          item.kind === "demo"
            ? item.kind
            : "live";
        return {
          label: typeof item.label === "string" ? item.label : "Preuve",
          url: typeof item.url === "string" ? item.url : "",
          kind,
        } satisfies ProjectProof;
      })
      .filter((item) => item.url.length > 0)
      .slice(0, 4);
  } catch {
    return [];
  }
}

function mergeProofs(
  rowProofs: ProjectProof[],
  repo: GithubRepo | null,
  liveUrl: string | null,
  repoUrl: string | null,
): ProjectProof[] {
  const proofs = [...rowProofs];
  const has = (url: string | null | undefined) => Boolean(url && proofs.some((p) => p.url === url));
  if (repoUrl && !has(repoUrl)) proofs.push({ label: "GitHub", url: repoUrl, kind: "repo" });
  if (liveUrl && !has(liveUrl)) proofs.push({ label: "Live", url: liveUrl, kind: "live" });
  if (repo?.htmlUrl && !has(repo.htmlUrl) && repo.htmlUrl !== repoUrl) {
    proofs.push({ label: "Repository", url: repo.htmlUrl, kind: "repo" });
  }
  return proofs.slice(0, 4);
}

function yearOf(date: string | null): string | null {
  if (!date) return null;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? null : String(parsed.getFullYear());
}

/** Lecture tolérante : une base injoignable ne doit pas casser le build. */
async function loadProjectRows(): Promise<ProjectRow[]> {
  try {
    return await db
      .select()
      .from(projectsTable)
      .orderBy(desc(projectsTable.featured), projectsTable.sortOrder);
  } catch (error) {
    console.error("[db] lecture des projets impossible", error);
    return [];
  }
}

/**
 * Fusionne trois sources :
 *  1. les dépôts GitHub (vérité automatique)
 *  2. les lignes Turso qui « habillent » un dépôt (`repo` renseigné)
 *  3. les projets 100 % manuels (`repo` à null)
 *
 * La locale fait partie de la clé de cache : trois variantes prérendues.
 */
export async function getProjects(locale: Locale): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const [repos, rows] = await Promise.all([getGithubRepos(), loadProjectRows()]);

  const byRepo = new Map(rows.filter((row) => row.repo).map((row) => [row.repo as string, row]));

  const fromRepos = repos.flatMap<{ project: Project; order: number }>((repo, index) => {
    const row = byRepo.get(repo.name);
    if (row?.hidden) return [];

    const derivedStack = [repo.language, ...repo.topics]
      .filter((item): item is string => Boolean(item))
      .slice(0, 6);
    const liveUrl = row?.liveUrl ?? (repo.homepage?.trim() ? repo.homepage.trim() : null);
    const repoUrl = row?.repoUrl ?? repo.htmlUrl;
    const tagline = pickTagline(row, locale, repo.description);

    const featured = row?.featured ?? false;
    return [
      {
        order: row?.sortOrder ?? 100 + index,
        project: {
          slug: repo.name,
          title: row?.title ?? titleize(repo.name),
          tagline,
          summary: pickLocalized(locale, row?.summary, row?.summaryEn, row?.summaryDe, tagline),
          problem: pickLocalized(locale, row?.problem, row?.problemEn, row?.problemDe) || null,
          approach: pickLocalized(locale, row?.approach, row?.approachEn, row?.approachDe) || null,
          impact: pickLocalized(locale, row?.impact, row?.impactEn, row?.impactDe) || null,
          contribution:
            pickLocalized(locale, row?.contribution, row?.contributionEn, row?.contributionDe) || null,
          features: pickLocalizedList(locale, row?.features, row?.featuresEn, row?.featuresDe),
          status: normalizeStatus(row?.status),
          group: normalizeGroup(row?.projectGroup, featured),
          category: normalizeCategory(row?.category ?? "openSource"),
          stack: row ? parseStack(row.stack) : derivedStack,
          liveUrl,
          repoUrl,
          accent: normalizeAccent(row?.accent, ACCENTS[index % ACCENTS.length]),
          featured,
          year: row?.year ?? yearOf(repo.createdAt),
          stars: repo.stars,
          language: repo.language,
          topics: repo.topics.slice(0, 6),
          updatedAt: repo.pushedAt || repo.updatedAt,
          source: "github" as const,
          proofs: mergeProofs(parseProofs(row?.proofs), repo, liveUrl, repoUrl),
        },
      },
    ];
  });

  const manual = rows.flatMap<{ project: Project; order: number }>((row, index) => {
    if (row.repo || row.hidden) return [];
    const tagline = pickTagline(row, locale, row.tagline);

    return [
      {
        order: row.sortOrder,
        project: {
          slug: row.slug,
          title: row.title,
          tagline,
          summary: pickLocalized(locale, row.summary, row.summaryEn, row.summaryDe, tagline),
          problem: pickLocalized(locale, row.problem, row.problemEn, row.problemDe) || null,
          approach: pickLocalized(locale, row.approach, row.approachEn, row.approachDe) || null,
          impact: pickLocalized(locale, row.impact, row.impactEn, row.impactDe) || null,
          contribution:
            pickLocalized(locale, row.contribution, row.contributionEn, row.contributionDe) || null,
          features: pickLocalizedList(locale, row.features, row.featuresEn, row.featuresDe),
          status: normalizeStatus(row.status),
          group: normalizeGroup(row.projectGroup, row.featured),
          category: normalizeCategory(row.category),
          stack: parseStack(row.stack),
          liveUrl: row.liveUrl,
          repoUrl: row.repoUrl,
          accent: normalizeAccent(row.accent, ACCENTS[(index + 1) % ACCENTS.length]),
          featured: row.featured,
          year: row.year ?? yearOf(row.updatedAt?.toISOString() ?? null),
          stars: 0,
          language: parseStack(row.stack)[0] ?? null,
          topics: [],
          updatedAt: (row.updatedAt ?? new Date()).toISOString(),
          source: "manual" as const,
          proofs: mergeProofs(parseProofs(row.proofs), null, row.liveUrl, row.repoUrl),
        },
      },
    ];
  });

  return [...fromRepos, ...manual]
    .sort(
      (a, b) =>
        Number(b.project.featured) - Number(a.project.featured) ||
        a.order - b.order ||
        b.project.stars - a.project.stars ||
        b.project.updatedAt.localeCompare(a.project.updatedAt),
    )
    .map((entry) => entry.project);
}


