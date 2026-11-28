export type Accent = "violet" | "cyan" | "lime" | "gold";

export type CategoryKey =
  | "ai"
  | "security"
  | "education"
  | "commerce"
  | "institutional"
  | "content"
  | "openSource"
  | "product";

export type ProjectGroup = "featured" | "other" | "exploration";
export type ProjectStatus = "live" | "in-progress" | "exploration" | "archived";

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
  contribution: string | null;
  features: string[];
  status: ProjectStatus;
  group: ProjectGroup;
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


