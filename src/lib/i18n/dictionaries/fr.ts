import type { CategoryKey, ProjectGroup, ProjectStatus } from "@/lib/types";

type StackLevel = "currently-learning" | "working-knowledge" | "project-experience";

export const fr = {
  meta: {
    title: "GaZaRa — Développeur logiciel & ingénieur produit",
    role: "Développeur logiciel & ingénieur produit",
    description:
      "Portfolio de GaZaRa, développeur logiciel et ingénieur produit. Je construis des produits numériques avec du code, l'IA et la curiosité, avec un objectif d'apprentissage futur en cybersécurité et génie logiciel sécurisé.",
    ogHeadline: ["Développeur logiciel", "& ingénieur produit."],
    ogStack: "Next.js · TypeScript · Produit · IA · Cybersécurité (apprentissage)",
  },

  nav: {
    aria: "Navigation principale",
    brand: "GaZaRa",
    home: "Accueil",
    about: "À propos",
    projects: "Projets",
    stack: "Stack technique",
    engineering: "Ingénierie",
    learning: "Parcours",
    contact: "Contact",
    language: "Changer de langue",
  },

  hero: {
    eyebrow: "SOFTWARE DEVELOPER & PRODUCT ENGINEER",
    titleLines: ["Développeur logiciel", "& ingénieur produit."],
    tagline: "Je construis des produits numériques avec du code, l'IA et la curiosité.",
    description:
      "Je transforme des idées en expériences numériques utiles, en combinant développement logiciel, réflexion produit et apprentissage continu.",
    focusLabel: "Focus actuel",
    focus:
      "Génie logiciel, développement assisté par IA et construction de bases solides pour un futur en cybersécurité.",
    primaryCta: "Explorer mon travail",
    secondaryCta: "Me contacter",
    scroll: "Défiler",
  },

  about: {
    kicker: "01 — À propos",
    title: "Construire avec curiosité, rigueur et sens du produit.",
    intro:
      "Je suis un développeur orienté produit, motivé par la création d'applications utiles et bien conçues. Mon approche combine apprentissage continu, expérimentation pratique et attention à la qualité.",
    blocks: [
      {
        title: "Ce que je fais",
        body:
          "Je conçois et développe des produits numériques : applications web, outils interactifs et expériences orientées utilisateur. J'aime passer d'une idée à un produit fonctionnel.",
      },
      {
        title: "Comment je travaille",
        body:
          "Je travaille de manière itérative : clarifier le besoin, construire une base simple, tester, puis améliorer. J'utilise les outils modernes, dont les workflows assistés par IA, pour apprendre plus vite tout en vérifiant le résultat.",
      },
      {
        title: "Où je vais",
        body:
          "Mon objectif à long terme est de me spécialiser en cybersécurité et en génie logiciel sécurisé. Je construis aujourd'hui les fondations techniques et les habitudes d'ingénierie nécessaires à cette trajectoire.",
      },
    ],
  },

  projects: {
    kicker: "02 — Projets",
    title: "Des projets réels, présentés avec contexte et honnêteté.",
    intro:
      "Chaque projet décrit le problème, les fonctionnalités principales, les technologies réellement utilisées, ma contribution et son statut actuel. Aucun projet inachevé n'est présenté comme terminé.",
    groups: {
      featured: "Projets phares",
      other: "Autres projets",
      exploration: "Explorations techniques",
    } satisfies Record<ProjectGroup, string>,
    statuses: {
      live: "En ligne",
      "in-progress": "En cours",
      exploration: "Exploration technique",
      archived: "Archivé",
    } satisfies Record<ProjectStatus, string>,
    empty: "Aucun projet dans cette section pour l'instant.",
    code: "Code",
    live: "Live",
    details: "Détails du projet",
    close: "Fermer",
    problem: "Problème résolu",
    features: "Fonctionnalités principales",
    contribution: "Ma contribution",
    stack: "Technologies utilisées",
    status: "Statut",
    updated: "Mis à jour",
    categories: {
      ai: "IA & automatisation",
      security: "Sécurité",
      education: "Éducation",
      commerce: "Commerce & plateforme",
      institutional: "Institutionnel",
      content: "Contenu",
      openSource: "Open source",
      product: "Produit",
    } satisfies Record<CategoryKey, string>,
  },

  stack: {
    kicker: "03 — Stack technique",
    title: "Technologies que j'utilise réellement, avec transparence.",
    intro:
      "Je n'affiche que des technologies utilisées dans des projets ou étudiées activement. Chaque élément indique un niveau honnête : en cours d'apprentissage, connaissances pratiques ou expérience projet.",
    levels: {
      "currently-learning": "En cours d'apprentissage",
      "working-knowledge": "Connaissances pratiques",
      "project-experience": "Expérience projet",
    } satisfies Record<StackLevel, string>,
    categories: [
      {
        title: "Développement",
        items: [
          { name: "JavaScript", level: "project-experience" as StackLevel },
          { name: "TypeScript", level: "project-experience" as StackLevel },
          { name: "Python", level: "currently-learning" as StackLevel },
        ],
      },
      {
        title: "Frontend",
        items: [
          { name: "React", level: "project-experience" as StackLevel },
          { name: "Next.js", level: "project-experience" as StackLevel },
          { name: "Tailwind CSS", level: "project-experience" as StackLevel },
        ],
      },
      {
        title: "Backend & données",
        items: [
          { name: "Turso", level: "project-experience" as StackLevel },
          { name: "SQLite", level: "working-knowledge" as StackLevel },
          { name: "Supabase", level: "working-knowledge" as StackLevel },
          { name: "Drizzle", level: "project-experience" as StackLevel },
        ],
      },
      {
        title: "Outils & workflow",
        items: [
          { name: "Git", level: "project-experience" as StackLevel },
          { name: "GitHub", level: "project-experience" as StackLevel },
          { name: "Vercel", level: "project-experience" as StackLevel },
          { name: "Cloudflare", level: "working-knowledge" as StackLevel },
        ],
      },
    ],
  },

  engineering: {
    kicker: "04 — Ingénierie",
    title: "Des principes pratiques pour construire des produits fiables.",
    intro:
      "J'applique des principes d'ingénierie réalistes, adaptés au contexte de chaque projet. L'objectif est d'écrire du code clair, maintenable et responsable.",
    principles: [
      {
        title: "Architecture claire",
        body:
          "Organiser le code pour qu'il soit lisible et évolutif : séparation des responsabilités, composants réutilisables et structure compréhensible.",
      },
      {
        title: "Maintenabilité",
        body:
          "Privilégier des noms explicites, des patterns simples et une documentation utile quand elle aide réellement à reprendre le projet plus tard.",
      },
      {
        title: "Performance",
        body:
          "Faire attention au chargement, au poids des assets et au rendu, en optimisant les points qui ont un impact réel sur l'expérience utilisateur.",
      },
      {
        title: "Développement assisté par IA",
        body:
          "Utiliser l'IA comme outil d'exploration et de productivité, tout en vérifiant, comprenant et validant le résultat avant de l'intégrer.",
      },
      {
        title: "Développement responsable",
        body:
          "Prendre en compte la sécurité de base, la protection des données, l'accessibilité et l'honnêteté sur ce qui est effectivement implémenté.",
      },
    ],
  },

  learning: {
    kicker: "05 — Parcours d'apprentissage",
    eyebrow: "BEYOND DEVELOPMENT — MY LEARNING JOURNEY",
    title: "Une progression cohérente, construite étape par étape.",
    intro:
      "Mon parcours est volontairement progressif : créer des produits réels aujourd'hui, renforcer les bases d'ingénierie, puis évoluer vers la cybersécurité comme spécialisation future.",
    phases: [
      {
        label: "Aujourd'hui",
        title: "Développeur logiciel & ingénieur produit",
        body: "Je construis des applications, des plateformes et des produits numériques.",
      },
      {
        label: "En développement",
        title: "Fondations en génie logiciel",
        body: "Python, Git, Linux, réseaux, architecture logicielle et bonnes pratiques.",
      },
      {
        label: "Ambition future",
        title: "Ingénieur cybersécurité",
        body: "Défense informatique, pentesting, forensique et sécurité des systèmes.",
      },
    ],
    stagesTitle: "Feuille de route d'apprentissage actuelle",
    stages: [
      {
        title: "Fondations de la programmation",
        body: "Python, algorithmes, structures de données, Git et génie logiciel.",
      },
      {
        title: "Systèmes & infrastructure",
        body: "Linux, ligne de commande, systèmes d'exploitation, réseaux et infrastructure.",
      },
      {
        title: "Fondations cybersécurité",
        body:
          "Sécurité réseau, durcissement système, authentification, vulnérabilités courantes et sécurité défensive.",
      },
      {
        title: "Spécialisation future",
        body:
          "Forensique numérique, tests d'intrusion, ingénierie sécurité et réponse aux incidents.",
      },
    ],
    note: "Feuille de route d'apprentissage — en progression, pas encore une expertise professionnelle.",
  },

  contact: {
    kicker: "06 — Contact",
    title: "Construisons quelque chose d'utile.",
    body:
      "Je suis ouvert aux échanges autour de projets, de stages, d'opportunités d'apprentissage et de collaboration. N'hésitez pas à me contacter.",
    emailLabel: "Email",
    copied: "Adresse copiée",
    copyHint: "Copier l'adresse",
    github: "Voir GitHub",
    location: "Allemagne / Remote",
  },

  footer: {
    brand: "GaZaRa — Portfolio / 2026",
    builtWith: "Next.js 16 · TypeScript · Tailwind · Turso",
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
};

type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? readonly Widen<U>[]
        : T extends object
          ? { readonly [K in keyof T]: Widen<T[K]> }
          : T;

export type Dictionary = Widen<typeof fr>;
