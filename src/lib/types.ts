export type Accent = "violet" | "cyan" | "lime";

/**
 * Clés de catégorie stockées en base (colonne `category`).
 * Le libellé affiché vient du dictionnaire de la locale courante.
 */
export type CategoryKey =
  | "ai"
  | "security"
  | "education"
  | "commerce"
  | "institutional"
  | "content"
  | "openSource"
  | "product";

export type ProjectProof = {
  label: string;
  url: string;
  kind: "repo" | "live" | "case-study" | "article" | "demo";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  problem: string | null;
  approach: string | null;
  impact: string | null;
  category: CategoryKey;
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  accent: Accent;
  featured: boolean;
  year: string | null;
  stars: number;
  language: string | null;
  topics: string[];
  updatedAt: string;
  source: "github" | "manual";
  proofs: ProjectProof[];
};

export type ProfileStats = {
  repos: number;
  stars: number;
  languages: number;
  years: number;
};
