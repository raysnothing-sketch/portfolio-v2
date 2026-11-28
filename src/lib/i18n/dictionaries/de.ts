import type { Dictionary } from "@/lib/i18n/dictionaries/fr";

export const de: Dictionary = {
  meta: {
    title: "GaZaRa — Softwareentwickler & Product Engineer",
    role: "Softwareentwickler & Product Engineer",
    description:
      "Portfolio von GaZaRa, Softwareentwickler und Product Engineer. Ich entwickle digitale Produkte mit Code, KI und Neugier – mit einem zukünftigen Lernfokus auf Cybersicherheit und Secure Software Engineering.",
    ogHeadline: ["Softwareentwickler", "& Product Engineer."],
    ogStack: "Next.js · TypeScript · Produkt · KI · Cybersicherheit (Lernziel)",
  },

  nav: {
    aria: "Hauptnavigation",
    brand: "GaZaRa",
    home: "Start",
    about: "Über mich",
    projects: "Projekte",
    stack: "Tech-Stack",
    engineering: "Engineering",
    learning: "Lernpfad",
    contact: "Kontakt",
    language: "Sprache wechseln",
  },

  hero: {
    eyebrow: "SOFTWARE DEVELOPER & PRODUCT ENGINEER",
    titleLines: ["Softwareentwickler", "& Product Engineer."],
    tagline: "Ich entwickle digitale Produkte mit Code, KI und Neugier.",
    description:
      "Ich mache aus Ideen nützliche digitale Erlebnisse – durch Softwareentwicklung, Produktdenken und kontinuierliches Lernen.",
    focusLabel: "Aktueller Fokus",
    focus:
      "Software Engineering, KI-gestützte Entwicklung und der Aufbau solider Grundlagen für einen zukünftigen Weg in die Cybersicherheit.",
    primaryCta: "Meine Arbeit entdecken",
    secondaryCta: "Kontakt aufnehmen",
    scroll: "Scrollen",
  },

  about: {
    kicker: "01 — Über mich",
    title: "Mit Neugier, Sorgfalt und Produktdenken bauen.",
    intro:
      "Ich bin ein produktorientierter Entwickler, der gern nützliche und gut durchdachte Anwendungen baut. Mein Ansatz verbindet kontinuierliches Lernen, praktisches Ausprobieren und Aufmerksamkeit für Qualität.",
    blocks: [
      {
        title: "Was ich mache",
        body:
          "Ich konzipiere und entwickle digitale Produkte: Webanwendungen, interaktive Tools und nutzerorientierte Erlebnisse. Mir macht es Spaß, eine Idee in ein funktionierendes Produkt zu überführen.",
      },
      {
        title: "Wie ich arbeite",
        body:
          "Ich arbeite iterativ: Bedarf klären, eine einfache Grundlage bauen, testen und dann verbessern. Ich nutze moderne Werkzeuge, einschließlich KI-gestützter Workflows, um schneller zu lernen – prüfe und validiere das Ergebnis aber immer selbst.",
      },
      {
        title: "Wohin ich gehe",
        body:
          "Mein langfristiges Ziel ist es, mich auf Cybersicherheit und Secure Software Engineering zu spezialisieren. Dafür baue ich heute die technischen Grundlagen und Engineering-Gewohnheiten auf.",
      },
    ],
  },

  projects: {
    kicker: "02 — Projekte",
    title: "Echte Projekte, ehrlich und mit Kontext dargestellt.",
    intro:
      "Jedes Projekt beschreibt das Problem, die wichtigsten Funktionen, die tatsächlich eingesetzten Technologien, meinen Beitrag und den aktuellen Status. Unfertige Arbeit wird nicht als abgeschlossen dargestellt.",
    groups: {
      featured: "Ausgewählte Projekte",
      other: "Weitere Projekte",
      exploration: "Technische Erkundungen",
    },
    statuses: {
      live: "Live",
      "in-progress": "In Arbeit",
      exploration: "Technische Erkundung",
      archived: "Archiviert",
    },
    empty: "In diesem Bereich gibt es noch keine Projekte.",
    code: "Code",
    live: "Live",
    details: "Projektdetails",
    close: "Schließen",
    problem: "Gelöstes Problem",
    features: "Wichtigste Funktionen",
    contribution: "Mein Beitrag",
    stack: "Eingesetzte Technologien",
    status: "Status",
    updated: "Aktualisiert",
    categories: {
      ai: "KI & Automatisierung",
      security: "Sicherheit",
      education: "Bildung",
      commerce: "Commerce & Plattform",
      institutional: "Institutionell",
      content: "Content",
      openSource: "Open Source",
      product: "Produkt",
    },
  },

  stack: {
    kicker: "03 — Tech-Stack",
    title: "Technologien, die ich tatsächlich nutze – transparent dargestellt.",
    intro:
      "Ich liste nur Technologien auf, die ich in Projekten einsetze oder aktiv lerne. Jeder Eintrag zeigt ein ehrliches Niveau: aktuell im Lernen, praktische Kenntnisse oder Projekterfahrung.",
    levels: {
      "currently-learning": "Aktuell im Lernen",
      "working-knowledge": "Praktische Kenntnisse",
      "project-experience": "Projekterfahrung",
    },
    categories: [
      {
        title: "Entwicklung",
        items: [
          { name: "JavaScript", level: "project-experience" },
          { name: "TypeScript", level: "project-experience" },
          { name: "Python", level: "currently-learning" },
        ],
      },
      {
        title: "Frontend",
        items: [
          { name: "React", level: "project-experience" },
          { name: "Next.js", level: "project-experience" },
          { name: "Tailwind CSS", level: "project-experience" },
        ],
      },
      {
        title: "Backend & Daten",
        items: [
          { name: "Turso", level: "project-experience" },
          { name: "SQLite", level: "working-knowledge" },
          { name: "Supabase", level: "working-knowledge" },
          { name: "Drizzle", level: "project-experience" },
        ],
      },
      {
        title: "Tools & Workflow",
        items: [
          { name: "Git", level: "project-experience" },
          { name: "GitHub", level: "project-experience" },
          { name: "Vercel", level: "project-experience" },
          { name: "Cloudflare", level: "working-knowledge" },
        ],
      },
    ],
  },

  engineering: {
    kicker: "04 — Engineering",
    title: "Praktische Prinzipien für verlässliche Produkte.",
    intro:
      "Ich wende realistische Engineering-Prinzipien an, passend zum Kontext jedes Projekts. Ziel ist klarer, wartbarer und verantwortungsvoller Code.",
    principles: [
      {
        title: "Klare Architektur",
        body:
          "Code so strukturieren, dass er lesbar und anpassbar bleibt: klare Verantwortlichkeiten, wiederverwendbare Komponenten und eine verständliche Struktur.",
      },
      {
        title: "Wartbarkeit",
        body:
          "Aussagekräftige Namen, einfache Muster und nützliche Dokumentation bevorzugen, wenn sie die spätere Arbeit am Projekt wirklich erleichtert.",
      },
      {
        title: "Performance",
        body:
          "Auf Ladezeiten, Asset-Größe und Rendering achten und dort optimieren, wo es die Nutzererfahrung spürbar verbessert.",
      },
      {
        title: "KI-gestützte Entwicklung",
        body:
          "KI als Werkzeug für Exploration und Produktivität nutzen – dabei Ergebnisse prüfen, verstehen und erst nach Validierung integrieren.",
      },
      {
        title: "Verantwortungsvolle Entwicklung",
        body:
          "Grundlegende Sicherheit, Datenschutz, Barrierefreiheit und Ehrlichkeit darüber berücksichtigen, was tatsächlich umgesetzt ist.",
      },
    ],
  },

  learning: {
    kicker: "05 — Lernpfad",
    eyebrow: "BEYOND DEVELOPMENT — MY LEARNING JOURNEY",
    title: "Eine kohärente Entwicklung, Schritt für Schritt aufgebaut.",
    intro:
      "Mein Weg ist bewusst progressiv: heute reale Produkte bauen, Engineering-Grundlagen stärken und langfristig in Richtung Cybersicherheit wachsen.",
    phases: [
      {
        label: "Heute",
        title: "Softwareentwickler & Product Engineer",
        body: "Ich baue Anwendungen, Plattformen und digitale Produkte.",
      },
      {
        label: "Im Aufbau",
        title: "Grundlagen im Software Engineering",
        body: "Python, Git, Linux, Netzwerke, Softwarearchitektur und Best Practices.",
      },
      {
        label: "Zukünftiges Ziel",
        title: "Cybersecurity Engineer",
        body: "Cyberabwehr, Pentesting, Forensik und Systemsicherheit.",
      },
    ],
    stagesTitle: "Aktuelle Lern-Roadmap",
    stages: [
      {
        title: "Grundlagen der Programmierung",
        body: "Python, Algorithmen, Datenstrukturen, Git und Software Engineering.",
      },
      {
        title: "Systeme & Infrastruktur",
        body: "Linux, Kommandozeile, Betriebssysteme, Netzwerke und Infrastruktur.",
      },
      {
        title: "Grundlagen der Cybersicherheit",
        body:
          "Netzwerksicherheit, Systemhärtung, Authentifizierung, häufige Schwachstellen und defensive Sicherheit.",
      },
      {
        title: "Künftige Spezialisierung",
        body:
          "Digitale Forensik, Penetrationstests, Security Engineering und Incident Response.",
      },
    ],
    note: "Lern-Roadmap – in Arbeit, noch keine professionelle Expertise.",
  },

  contact: {
    kicker: "06 — Kontakt",
    title: "Lass uns etwas Nützliches bauen.",
    body:
      "Ich bin offen für Gespräche über Projekte, Praktika, Lernmöglichkeiten und Zusammenarbeit. Melde dich gern.",
    emailLabel: "E-Mail",
    copied: "Adresse kopiert",
    copyHint: "Adresse kopieren",
    github: "GitHub ansehen",
    location: "Deutschland / Remote",
  },

  footer: {
    brand: "GaZaRa — Portfolio / 2026",
    builtWith: "Next.js 16 · TypeScript · Tailwind · Turso",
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