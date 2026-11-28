import type { Dictionary } from "@/lib/i18n/dictionaries/fr";

export const en: Dictionary = {
  meta: {
    title: "GaZaRa — Software Developer & Product Engineer",
    role: "Software Developer & Product Engineer",
    description:
      "Portfolio of GaZaRa, a software developer and product engineer. I build digital products with code, AI, and curiosity, with a future learning focus on cybersecurity and secure software engineering.",
    ogHeadline: ["Software Developer", "& Product Engineer."],
    ogStack: "Next.js · TypeScript · Product · AI · Cybersecurity (learning)",
  },

  nav: {
    aria: "Main navigation",
    brand: "GaZaRa",
    home: "Home",
    about: "About",
    projects: "Projects",
    stack: "Tech Stack",
    engineering: "Engineering",
    learning: "Learning Path",
    contact: "Contact",
    language: "Change language",
  },

  hero: {
    eyebrow: "SOFTWARE DEVELOPER & PRODUCT ENGINEER",
    titleLines: ["Software Developer", "& Product Engineer."],
    tagline: "Building digital products with code, AI and curiosity.",
    description:
      "I turn ideas into useful digital experiences by combining software development, product thinking, and continuous learning.",
    focusLabel: "Current focus",
    focus:
      "Software engineering, AI-assisted development, and building strong foundations for a future in cybersecurity.",
    primaryCta: "Explore my work",
    secondaryCta: "Get in touch",
    scroll: "Scroll",
  },

  about: {
    kicker: "01 — About",
    title: "Building with curiosity, care, and product thinking.",
    intro:
      "I'm a product-minded developer motivated by creating useful, well-crafted applications. My approach combines continuous learning, practical experimentation, and attention to quality.",
    blocks: [
      {
        title: "What I do",
        body:
          "I design and build digital products: web applications, interactive tools, and user-focused experiences. I enjoy taking an idea from concept to a working product.",
      },
      {
        title: "How I work",
        body:
          "I work iteratively: clarify the need, build a simple foundation, test, then improve. I use modern tools, including AI-assisted workflows, to learn faster while still reviewing and validating the result.",
      },
      {
        title: "Where I'm going",
        body:
          "My long-term goal is to specialize in cybersecurity and secure software engineering. I'm building the technical foundations and engineering habits needed for that path today.",
      },
    ],
  },

  projects: {
    kicker: "02 — Projects",
    title: "Real projects, presented with context and honesty.",
    intro:
      "Each project explains the problem, main features, technologies actually used, my contribution, and its current status. Unfinished work is never presented as completed.",
    groups: {
      featured: "Featured Projects",
      other: "Other Projects",
      exploration: "Technical Explorations",
    },
    statuses: {
      live: "Live",
      "in-progress": "In Progress",
      exploration: "Technical Exploration",
      archived: "Archived",
    },
    empty: "No projects in this section yet.",
    code: "Code",
    live: "Live",
    details: "Project details",
    close: "Close",
    problem: "Problem solved",
    features: "Main features",
    contribution: "My contribution",
    stack: "Technologies used",
    status: "Status",
    updated: "Updated",
    categories: {
      ai: "AI & Automation",
      security: "Security",
      education: "Education",
      commerce: "Commerce & Platform",
      institutional: "Institutional",
      content: "Content",
      openSource: "Open Source",
      product: "Product",
    },
  },

  stack: {
    kicker: "03 — Tech Stack",
    title: "Technologies I actually use, with transparency.",
    intro:
      "I only list technologies I use in projects or actively study. Each item includes an honest level: currently learning, working knowledge, or project experience.",
    levels: {
      "currently-learning": "Currently Learning",
      "working-knowledge": "Working Knowledge",
      "project-experience": "Project Experience",
    },
    categories: [
      {
        title: "Development",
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
        title: "Backend & Data",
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
    title: "Practical principles for building reliable products.",
    intro:
      "I apply realistic engineering principles adapted to each project's context. The goal is clear, maintainable, and responsible code.",
    principles: [
      {
        title: "Clean Architecture",
        body:
          "Organize code so it stays readable and adaptable: clear responsibilities, reusable components, and an understandable structure.",
      },
      {
        title: "Maintainability",
        body:
          "Prefer explicit names, simple patterns, and useful documentation when it genuinely helps future work on the project.",
      },
      {
        title: "Performance",
        body:
          "Pay attention to loading, asset weight, and rendering, optimizing where it has a real impact on the user experience.",
      },
      {
        title: "AI-Assisted Development",
        body:
          "Use AI as a tool for exploration and productivity, while reviewing, understanding, and validating the result before integrating it.",
      },
      {
        title: "Responsible Development",
        body:
          "Consider baseline security, data protection, accessibility, and honesty about what is actually implemented.",
      },
    ],
  },

  learning: {
    kicker: "05 — Learning Path",
    eyebrow: "BEYOND DEVELOPMENT — MY LEARNING JOURNEY",
    title: "A coherent progression, built step by step.",
    intro:
      "My path is intentionally progressive: build real products today, strengthen engineering foundations, and grow toward cybersecurity as a future specialization.",
    phases: [
      {
        label: "Today",
        title: "Software Developer & Product Engineer",
        body: "I build applications, platforms, and digital products.",
      },
      {
        label: "In development",
        title: "Software Engineering Foundations",
        body: "Python, Git, Linux, networking, software architecture, and best practices.",
      },
      {
        label: "Future ambition",
        title: "Cybersecurity Engineer",
        body: "Cyber defense, pentesting, forensics, and systems security.",
      },
    ],
    stagesTitle: "Current learning roadmap",
    stages: [
      {
        title: "Programming Foundations",
        body: "Python, algorithms, data structures, Git, and software engineering.",
      },
      {
        title: "Systems & Infrastructure",
        body: "Linux, command line, operating systems, networking, and infrastructure.",
      },
      {
        title: "Cybersecurity Foundations",
        body:
          "Network security, system hardening, authentication, common vulnerabilities, and defensive security.",
      },
      {
        title: "Future Specialization",
        body:
          "Digital forensics, penetration testing, security engineering, and incident response.",
      },
    ],
    note: "Learning roadmap — in progress, not yet professional expertise.",
  },

  contact: {
    kicker: "06 — Contact",
    title: "Let's build something useful.",
    body:
      "I'm open to conversations about projects, internships, learning opportunities, and collaboration. Feel free to reach out.",
    emailLabel: "Email",
    copied: "Address copied",
    copyHint: "Copy address",
    github: "View GitHub",
    location: "Germany / Remote",
  },

  footer: {
    brand: "GaZaRa — Portfolio / 2026",
    builtWith: "Next.js 16 · TypeScript · Tailwind · Turso",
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