import type { CategoryKey } from "@/lib/types";

/**
 * Dictionnaire français — source de vérité du type `Dictionary`.
 * Les autres locales sont typées à partir de cet objet : une clé oubliée
 * casse le build, pas l'interface.
 */
export const fr = {
  meta: {
    title: "GaZaRa — Ingénierie logicielle & cybersécurité",
    role: "Ingénieur logiciel & cybersécurité",
    description:
      "Portfolio de GaZaRa, spécialisé en ingénierie logicielle et cybersécurité. Projets Next.js/TypeScript, architectures edge, preuves techniques, démos interactives et documentation orientée impact.",
    ogHeadline: ["Ingénierie logicielle", "& cybersécurité."],
    ogStack: "Next.js · TypeScript · Sécurité · Edge · Three.js",
  },

  nav: {
    aria: "Navigation principale",
    brand: "GaZaRa",
    projects: "Projets",
    system: "Méthode",
    proof: "Preuves",
    contact: "Contact",
    available: "Disponible pour stage/alternance",
    language: "Changer de langue",
  },

  hero: {
    eyebrowLeft: "Software Engineering & Cybersecurity",
    eyebrowRight: "Next.js · TypeScript · Edge · Sécurité",
    titleLines: ["Je conçois des", "produits web fiables,", "sécurisés et mesurables."],
    description:
      "Étudiant et ingénieur produit orienté Software Engineering & Cybersecurity. Je construis des applications Next.js performantes, documente les choix techniques, et relie chaque projet à des preuves concrètes : code, démo, architecture et impact.",
    primaryCta: "Voir les projets",
    secondaryCta: "Explorer GitHub",
    scroll: "Défiler",
    proofStrip: [
      "Projets synchronisés depuis GitHub",
      "Études de cas techniques",
      "Focus sécurité by design",
    ],
    stats: {
      repos: "Dépôts publics",
      stars: "Étoiles",
      languages: "Langages",
      years: "Années de pratique",
    },
  },

  projects: {
    kicker: "01 — Projets & preuves",
    title: "Des projets documentés, avec contexte, choix techniques et preuves.",
    sync: "Sync GitHub · cache 1 h",
    all: "Tous",
    empty: "Aucun projet dans cette catégorie pour l’instant.",
    code: "Code",
    view: "Démo / Live",
    caseStudy: "Détails",
    close: "Fermer",
    problem: "Problème",
    approach: "Approche technique",
    impact: "Impact / résultat",
    proofs: "Preuves",
    stack: "Stack",
    featured: "Sélection",
    starsUnit: "étoiles",
    updated: "Mis à jour",
    categories: {
      ai: "IA & automatisation",
      security: "Cybersécurité",
      education: "Éducation & sécurité",
      commerce: "Plateformes & commerce",
      institutional: "Institutionnel",
      content: "Contenu & édition",
      openSource: "Open source",
      product: "Produit",
    } satisfies Record<CategoryKey, string>,
  },

  proof: {
    kicker: "02 — Preuves & spécialisation",
    title: "Software Engineering & Cybersecurity, avec une approche orientée preuves.",
    intro:
      "Je ne présente pas seulement des écrans : je montre comment un système est pensé, sécurisé, testé et livré. L’objectif est d’être lisible pour un recruteur technique comme pour un responsable de formation.",
    pillars: [
      {
        title: "Ingénierie logicielle",
        body:
          "Architecture claire, typage strict, composants réutilisables, séparation des responsabilités et dette technique maîtrisée.",
        evidence: ["Next.js App Router", "TypeScript strict", "Validation Zod", "Tests & CI"],
      },
      {
        title: "Cybersécurité appliquée",
        body:
          "Réduction de la surface d’attaque, validation des entrées, gestion saine des secrets, et principes de moindre privilège.",
        evidence: ["OWASP mindset", "Validation serveur", "Headers & CSP", "Least privilege"],
      },
      {
        title: "Livraison & communication",
        body:
          "Chaque projet est relié à des preuves : dépôt, démo, documentation, choix techniques et points d’amélioration.",
        evidence: ["GitHub sync", "Case studies", "Démos interactives", "Documentation"],
      },
    ],
    githubTitle: "Signal GitHub réel",
    githubBody:
      "Les dépôts publics, langages, étoiles et dates de mise à jour sont synchronisés automatiquement pour refléter l’activité réelle.",
    demoTitle: "Démo interactive",
    demoBody:
      "Un mini audit côté client illustre la démarche sécurité : vérifier, expliquer, puis proposer une action concrète.",
    demoChecks: [
      { id: "https", label: "HTTPS actif", detail: "Le transport est chiffré." },
      { id: "headers", label: "Headers de sécurité", detail: "CSP, X-Content-Type-Options, frame protection." },
      { id: "validation", label: "Validation des entrées", detail: "Zod côté serveur avant toute mutation." },
      { id: "secrets", label: "Secrets protégés", detail: "Aucun secret exposé côté client." },
    ],
    demoButton: "Lancer l’audit",
    demoRunning: "Audit en cours…",
    demoResult: "Résultat",
    demoScore: "Score de posture",
  },

  system: {
    kicker: "03 — Méthode",
    title: "Une méthode de travail lisible et reproductible.",
    intro:
      "Je privilégie des systèmes simples à expliquer, à maintenir et à sécuriser. Chaque décision doit pouvoir être justifiée techniquement.",
    principles: [
      {
        title: "Architecture lisible",
        body:
          "App Router, Server Components par défaut, Server Actions pour les mutations. La logique métier vit dans /lib, jamais dans les composants.",
        tags: ["RSC", "Server Actions", "Feature-driven"],
      },
      {
        title: "Performance mesurée",
        body:
          "Budgets de bundle, rendu 3D coupé hors viewport, images optimisées, cache par profil. On mesure avant d’optimiser, jamais l’inverse.",
        tags: ["Core Web Vitals", "ISR", "Lazy 3D"],
      },
      {
        title: "Sécurité par défaut",
        body:
          "Validation Zod à chaque frontière, secrets hors du client, données dérivées côté serveur. Un formulaire n’est jamais une source de vérité.",
        tags: ["Zod", "Least privilege", "Secure defaults"],
      },
    ],
    treeCaption: "arborescence — structure réelle du projet",
    tree: `portfolio-v2
├─ src/app/[locale]/   RSC · metadata · i18n
├─ src/lib/github.ts   synchronisation GitHub (cache 1 h)
├─ src/lib/projects.ts fusion GitHub ↔ Turso + preuves
├─ src/lib/i18n/       dictionnaires DE · EN · FR
├─ src/components/     UI accessible · Motion · Three.js
└─ src/lib/db/         Turso libSQL · Drizzle ORM`,
  },

  contact: {
    kicker: "04 — Contact",
    title: "Parlons d’un projet, d’un stage ou d’une alternance.",
    body:
      "Je suis à l’aise pour échanger avec un recruteur technique comme avec un responsable de formation. Je peux présenter les choix d’architecture, la démarche sécurité et les résultats mesurables.",
    copied: "Adresse copiée",
    copyHint: "Copier l’adresse",
    github: "Voir mon GitHub",
    location: "Europe · Remote / hybride",
  },

  footer: {
    brand: "GaZaRa — Portfolio / 2026",
    builtWith: "Next.js 16 · Turso · Three.js · Motion · Accessibilité",
    views: "vues",
    top: "Haut",
  },

  languages: {
    de: "Deutsch",
    en: "English",
    fr: "Français",
  },

  a11y: {
    skip: "Aller au contenu",
  },
} as const satisfies DictionaryShape;

/** Forme attendue : des chaînes partout, les tableaux restent lisibles. */
type DictionaryShape = {
  meta: {
    title: string;
    role: string;
    description: string;
    ogHeadline: readonly string[];
    ogStack: string;
  };
  nav: {
    aria: string;
    brand: string;
    projects: string;
    system: string;
    proof: string;
    contact: string;
    available: string;
    language: string;
  };
  hero: {
    eyebrowLeft: string;
    eyebrowRight: string;
    titleLines: readonly string[];
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scroll: string;
    proofStrip: readonly string[];
    stats: { repos: string; stars: string; languages: string; years: string };
  };
  projects: {
    kicker: string;
    title: string;
    sync: string;
    all: string;
    empty: string;
    code: string;
    view: string;
    caseStudy: string;
    close: string;
    problem: string;
    approach: string;
    impact: string;
    proofs: string;
    stack: string;
    featured: string;
    starsUnit: string;
    updated: string;
    categories: Record<CategoryKey, string>;
  };
  proof: {
    kicker: string;
    title: string;
    intro: string;
    pillars: readonly {
      title: string;
      body: string;
      evidence: readonly string[];
    }[];
    githubTitle: string;
    githubBody: string;
    demoTitle: string;
    demoBody: string;
    demoChecks: readonly { id: string; label: string; detail: string }[];
    demoButton: string;
    demoRunning: string;
    demoResult: string;
    demoScore: string;
  };
  system: {
    kicker: string;
    title: string;
    intro: string;
    principles: readonly {
      title: string;
      body: string;
      tags: readonly string[];
    }[];
    treeCaption: string;
    tree: string;
  };
  contact: {
    kicker: string;
    title: string;
    body: string;
    copied: string;
    copyHint: string;
    github: string;
    location: string;
  };
  footer: { brand: string; builtWith: string; views: string; top: string };
  languages: Record<"de" | "en" | "fr", string>;
  a11y: { skip: string };
};

export type Dictionary = DictionaryShape;
