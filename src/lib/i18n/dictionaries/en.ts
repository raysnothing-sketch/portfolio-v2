import type { Dictionary } from "@/lib/i18n/dictionaries/fr";

export const en: Dictionary = {
  meta: {
    title: "GaZaRa — Software Engineering & Cybersecurity",
    role: "Software Engineer & Cybersecurity",
    description:
      "Portfolio of GaZaRa, focused on software engineering and cybersecurity. Next.js/TypeScript projects, edge architectures, technical evidence, interactive demos, and impact-oriented documentation.",
    ogHeadline: ["Software engineering", "& cybersecurity."],
    ogStack: "Next.js · TypeScript · Security · Edge · Three.js",
  },

  nav: {
    aria: "Main navigation",
    brand: "GaZaRa",
    projects: "Projects",
    system: "Method",
    proof: "Evidence",
    contact: "Contact",
    available: "Open to internships/apprenticeships",
    language: "Change language",
  },

  hero: {
    eyebrowLeft: "Software Engineering & Cybersecurity",
    eyebrowRight: "Next.js · TypeScript · Edge · Security",
    titleLines: ["I build", "reliable, secure,", "measurable web products."],
    description:
      "Student and product-minded engineer focused on Software Engineering & Cybersecurity. I build performant Next.js applications, document technical decisions, and back every project with concrete evidence: code, demos, architecture, and impact.",
    primaryCta: "View projects",
    secondaryCta: "Explore GitHub",
    scroll: "Scroll",
    proofStrip: [
      "Projects synced from GitHub",
      "Technical case studies",
      "Security-by-design mindset",
    ],
    stats: {
      repos: "Public repos",
      stars: "Stars",
      languages: "Languages",
      years: "Years of practice",
    },
  },

  projects: {
    kicker: "01 — Projects & evidence",
    title: "Documented projects with context, technical choices, and proof.",
    sync: "GitHub sync · 1h cache",
    all: "All",
    empty: "No projects in this category yet.",
    code: "Code",
    view: "Demo / Live",
    caseStudy: "Details",
    close: "Close",
    problem: "Problem",
    approach: "Technical approach",
    impact: "Impact / outcome",
    proofs: "Evidence",
    stack: "Stack",
    featured: "Featured",
    starsUnit: "stars",
    updated: "Updated",
    categories: {
      ai: "AI & automation",
      security: "Cybersecurity",
      education: "Education & security",
      commerce: "Platforms & commerce",
      institutional: "Institutional",
      content: "Content & publishing",
      openSource: "Open source",
      product: "Product",
    },
  },

  proof: {
    kicker: "02 — Evidence & specialization",
    title: "Software Engineering & Cybersecurity, with an evidence-first approach.",
    intro:
      "I don't just show screens: I show how a system is designed, secured, tested, and delivered. The goal is to be clear for both technical recruiters and admissions reviewers.",
    pillars: [
      {
        title: "Software engineering",
        body:
          "Clear architecture, strict typing, reusable components, separation of concerns, and controlled technical debt.",
        evidence: ["Next.js App Router", "Strict TypeScript", "Zod validation", "Tests & CI"],
      },
      {
        title: "Applied cybersecurity",
        body:
          "Reduced attack surface, input validation, safe secret handling, and least-privilege principles.",
        evidence: ["OWASP mindset", "Server-side validation", "Headers & CSP", "Least privilege"],
      },
      {
        title: "Delivery & communication",
        body:
          "Every project is backed by evidence: repository, demo, documentation, technical decisions, and improvement areas.",
        evidence: ["GitHub sync", "Case studies", "Interactive demos", "Documentation"],
      },
    ],
    githubTitle: "Real GitHub signal",
    githubBody:
      "Public repositories, languages, stars, and update dates are synced automatically to reflect real activity.",
    demoTitle: "Interactive demo",
    demoBody:
      "A small client-side audit illustrates the security mindset: check, explain, then propose a concrete action.",
    demoChecks: [
      { id: "https", label: "HTTPS active", detail: "Transport is encrypted." },
      { id: "headers", label: "Security headers", detail: "CSP, X-Content-Type-Options, frame protection." },
      { id: "validation", label: "Input validation", detail: "Zod on the server before any mutation." },
      { id: "secrets", label: "Secrets protected", detail: "No secrets exposed to the client." },
    ],
    demoButton: "Run audit",
    demoRunning: "Running audit…",
    demoResult: "Result",
    demoScore: "Posture score",
  },

  system: {
    kicker: "03 — Method",
    title: "A readable, repeatable way of working.",
    intro:
      "I favor systems that are simple to explain, maintain, and secure. Every decision should be technically justifiable.",
    principles: [
      {
        title: "Readable architecture",
        body:
          "App Router, Server Components by default, Server Actions for mutations. Business logic lives in /lib, never in components.",
        tags: ["RSC", "Server Actions", "Feature-driven"],
      },
      {
        title: "Measured performance",
        body:
          "Bundle budgets, 3D rendering paused off-screen, optimized images, per-profile caching. Measure first, optimize second.",
        tags: ["Core Web Vitals", "ISR", "Lazy 3D"],
      },
      {
        title: "Secure by default",
        body:
          "Zod validation at every boundary, secrets kept off the client, data derived on the server. A form is never a source of truth.",
        tags: ["Zod", "Least privilege", "Secure defaults"],
      },
    ],
    treeCaption: "file tree — real project structure",
    tree: `portfolio-v2
├─ src/app/[locale]/   RSC · metadata · i18n
├─ src/lib/github.ts   GitHub sync (1h cache)
├─ src/lib/projects.ts GitHub ↔ Turso merge + evidence
├─ src/lib/i18n/       DE · EN · FR dictionaries
├─ src/components/     accessible UI · Motion · Three.js
└─ src/lib/db/         Turso libSQL · Drizzle ORM`,
  },

  contact: {
    kicker: "04 — Contact",
    title: "Let's talk about a project, internship, or apprenticeship.",
    body:
      "I'm comfortable speaking with both technical recruiters and admissions reviewers. I can walk through architecture choices, security approach, and measurable outcomes.",
    copied: "Email copied",
    copyHint: "Copy email",
    github: "View my GitHub",
    location: "Europe · Remote / hybrid",
  },

  footer: {
    brand: "GaZaRa — Portfolio / 2026",
    builtWith: "Next.js 16 · Turso · Three.js · Motion · Accessibility",
    views: "views",
    top: "Top",
  },

  languages: {
    de: "Deutsch",
    en: "English",
    fr: "Français",
  },

  a11y: {
    skip: "Skip to content",
  },
};
