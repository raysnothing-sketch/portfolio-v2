import type { Dictionary } from "@/lib/i18n/dictionaries/fr";

export const de: Dictionary = {
  meta: {
    title: "GaZaRa — Software Engineering & Cybersicherheit",
    role: "Software Engineer & Cybersicherheit",
    description:
      "Portfolio von GaZaRa mit Schwerpunkt Software Engineering und Cybersicherheit. Next.js/TypeScript-Projekte, Edge-Architekturen, technische Nachweise, interaktive Demos und wirkungsorientierte Dokumentation.",
    ogHeadline: ["Software Engineering", "& Cybersicherheit."],
    ogStack: "Next.js · TypeScript · Security · Edge · Three.js",
  },

  nav: {
    aria: "Hauptnavigation",
    brand: "GaZaRa",
    projects: "Projekte",
    system: "Methode",
    proof: "Nachweise",
    contact: "Kontakt",
    available: "Offen für Praktikum/Ausbildung",
    language: "Sprache wechseln",
  },

  hero: {
    eyebrowLeft: "Software Engineering & Cybersicherheit",
    eyebrowRight: "Next.js · TypeScript · Edge · Security",
    titleLines: ["Ich entwickle", "zuverlässige, sichere,", "messbare Webprodukte."],
    description:
      "Student und produktorientierter Engineer mit Fokus auf Software Engineering und Cybersicherheit. Ich baue performante Next.js-Anwendungen, dokumentiere technische Entscheidungen und belege jedes Projekt mit konkreten Nachweisen: Code, Demo, Architektur und Wirkung.",
    primaryCta: "Projekte ansehen",
    secondaryCta: "GitHub erkunden",
    scroll: "Scrollen",
    proofStrip: [
      "Projekte mit GitHub synchronisiert",
      "Technische Fallstudien",
      "Security-by-Design-Denkweise",
    ],
    stats: {
      repos: "Öffentliche Repos",
      stars: "Sterne",
      languages: "Sprachen",
      years: "Jahre Praxis",
    },
  },

  projects: {
    kicker: "01 — Projekte & Nachweise",
    title: "Dokumentierte Projekte mit Kontext, technischen Entscheidungen und Belegen.",
    sync: "GitHub-Sync · 1 Std. Cache",
    all: "Alle",
    empty: "In dieser Kategorie gibt es derzeit keine Projekte.",
    code: "Code",
    view: "Demo / Live",
    caseStudy: "Details",
    close: "Schließen",
    problem: "Problem",
    approach: "Technischer Ansatz",
    impact: "Wirkung / Ergebnis",
    proofs: "Nachweise",
    stack: "Stack",
    featured: "Auswahl",
    starsUnit: "Sterne",
    updated: "Aktualisiert",
    categories: {
      ai: "KI & Automatisierung",
      security: "Cybersicherheit",
      education: "Bildung & Sicherheit",
      commerce: "Plattformen & Handel",
      institutional: "Institutionell",
      content: "Content & Publishing",
      openSource: "Open Source",
      product: "Produkt",
    },
  },

  proof: {
    kicker: "02 — Nachweise & Spezialisierung",
    title: "Software Engineering & Cybersicherheit mit nachweisorientiertem Ansatz.",
    intro:
      "Ich zeige nicht nur Oberflächen, sondern wie ein System entworfen, abgesichert, getestet und ausgeliefert wird. Das soll sowohl für technische Recruiter als auch für Verantwortliche in der Ausbildung klar sein.",
    pillars: [
      {
        title: "Software Engineering",
        body:
          "Klare Architektur, strikte Typisierung, wiederverwendbare Komponenten, Trennung von Verantwortlichkeiten und kontrollierte technische Schulden.",
        evidence: ["Next.js App Router", "Striktes TypeScript", "Zod-Validierung", "Tests & CI"],
      },
      {
        title: "Angewandte Cybersicherheit",
        body:
          "Reduzierte Angriffsfläche, Eingabevalidierung, sicherer Umgang mit Secrets und Least-Privilege-Prinzipien.",
        evidence: ["OWASP-Denkweise", "Serverseitige Validierung", "Headers & CSP", "Least Privilege"],
      },
      {
        title: "Lieferung & Kommunikation",
        body:
          "Jedes Projekt ist mit Nachweisen hinterlegt: Repository, Demo, Dokumentation, technische Entscheidungen und Verbesserungsfelder.",
        evidence: ["GitHub-Sync", "Fallstudien", "Interaktive Demos", "Dokumentation"],
      },
    ],
    githubTitle: "Echtes GitHub-Signal",
    githubBody:
      "Öffentliche Repositories, Sprachen, Sterne und Aktualisierungsdaten werden automatisch synchronisiert und spiegeln reale Aktivität wider.",
    demoTitle: "Interaktive Demo",
    demoBody:
      "Ein kleiner clientseitiger Audit veranschaulicht die Security-Denkweise: prüfen, erklären, dann eine konkrete Maßnahme vorschlagen.",
    demoChecks: [
      { id: "https", label: "HTTPS aktiv", detail: "Der Transport ist verschlüsselt." },
      { id: "headers", label: "Security-Header", detail: "CSP, X-Content-Type-Options, Frame-Schutz." },
      { id: "validation", label: "Eingabevalidierung", detail: "Zod auf dem Server vor jeder Mutation." },
      { id: "secrets", label: "Secrets geschützt", detail: "Keine Secrets im Client exponiert." },
    ],
    demoButton: "Audit starten",
    demoRunning: "Audit läuft…",
    demoResult: "Ergebnis",
    demoScore: "Sicherheitswert",
  },

  system: {
    kicker: "03 — Methode",
    title: "Eine klare, nachvollziehbare Arbeitsweise.",
    intro:
      "Ich bevorzuge Systeme, die einfach zu erklären, zu warten und abzusichern sind. Jede Entscheidung sollte technisch begründbar sein.",
    principles: [
      {
        title: "Lesbare Architektur",
        body:
          "App Router, standardmäßig Server Components, Server Actions für Mutationen. Die Fachlogik lebt in /lib, nie in den Komponenten.",
        tags: ["RSC", "Server Actions", "Feature-driven"],
      },
      {
        title: "Gemessene Performance",
        body:
          "Bundle-Budgets, 3D-Rendering außerhalb des Viewports gestoppt, optimierte Bilder, Cache pro Profil. Erst messen, dann optimieren.",
        tags: ["Core Web Vitals", "ISR", "Lazy 3D"],
      },
      {
        title: "Sicherheit als Standard",
        body:
          "Zod-Validierung an jeder Grenze, Secrets außerhalb des Clients, abgeleitete Daten auf dem Server. Ein Formular ist nie eine Quelle der Wahrheit.",
        tags: ["Zod", "Least Privilege", "Secure Defaults"],
      },
    ],
    treeCaption: "Verzeichnisbaum — reale Projektstruktur",
    tree: `portfolio-v2
├─ src/app/[locale]/   RSC · Metadaten · i18n
├─ src/lib/github.ts   GitHub-Sync (1 Std. Cache)
├─ src/lib/projects.ts GitHub ↔ Turso Merge + Nachweise
├─ src/lib/i18n/       Wörterbücher DE · EN · FR
├─ src/components/     barrierefreie UI · Motion · Three.js
└─ src/lib/db/         Turso libSQL · Drizzle ORM`,
  },

  contact: {
    kicker: "04 — Kontakt",
    title: "Lassen Sie uns über ein Projekt, Praktikum oder eine Ausbildung sprechen.",
    body:
      "Ich kann sowohl mit technischen Recruitern als auch mit Verantwortlichen in der Ausbildung sprechen. Ich erkläre Architekturentscheidungen, den Security-Ansatz und messbare Ergebnisse nachvollziehbar.",
    copied: "Adresse kopiert",
    copyHint: "Adresse kopieren",
    github: "Mein GitHub ansehen",
    location: "Europa · Remote / hybrid",
  },

  footer: {
    brand: "GaZaRa — Portfolio / 2026",
    builtWith: "Next.js 16 · Turso · Three.js · Motion · Barrierefreiheit",
    views: "Aufrufe",
    top: "Nach oben",
  },

  languages: {
    de: "Deutsch",
    en: "English",
    fr: "Français",
  },

  a11y: {
    skip: "Zum Inhalt springen",
  },
};
