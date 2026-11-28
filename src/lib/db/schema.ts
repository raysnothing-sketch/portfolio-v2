import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * Projets affichés sur le portfolio.
 *
 * Deux usages :
 *  - `repo` renseigné  -> habille un dépôt GitHub (override des champs dérivés)
 *  - `repo` à null     -> projet non public sur GitHub, ajouté manuellement
 *
 * `category` stocke une clé technique (`ai`, `security`, …) traduite à
 * l'affichage par le dictionnaire de la locale courante.
 */
export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  repo: text("repo"),
  title: text("title").notNull(),
  tagline: text("tagline").notNull(),
  taglineEn: text("tagline_en"),
  taglineDe: text("tagline_de"),
  summary: text("summary"),
  summaryEn: text("summary_en"),
  summaryDe: text("summary_de"),
  problem: text("problem"),
  problemEn: text("problem_en"),
  problemDe: text("problem_de"),
  approach: text("approach"),
  approachEn: text("approach_en"),
  approachDe: text("approach_de"),
  impact: text("impact"),
  impactEn: text("impact_en"),
  impactDe: text("impact_de"),
  contribution: text("contribution"),
  contributionEn: text("contribution_en"),
  contributionDe: text("contribution_de"),
  features: text("features").notNull().default("[]"),
  featuresEn: text("features_en"),
  featuresDe: text("features_de"),
  status: text("status").notNull().default("live"),
  projectGroup: text("project_group").notNull().default("other"),
  proofs: text("proofs").notNull().default("[]"),
  category: text("category").notNull().default("product"),
  stack: text("stack").notNull().default("[]"),
  liveUrl: text("live_url"),
  repoUrl: text("repo_url"),
  accent: text("accent").notNull().default("violet"),
  featured: integer("featured", { mode: "boolean" }).notNull().default(false),
  hidden: integer("hidden", { mode: "boolean" }).notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  year: text("year"),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

/** Compteur de visites (une ligne par page). */
export const pageViews = sqliteTable("page_views", {
  id: text("id").primaryKey(),
  count: integer("count").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export type ProjectRow = typeof projects.$inferSelect;
export type PageViewRow = typeof pageViews.$inferSelect;
