/**
 * Seed the Turso database with portfolio projects.
 * Usage: pnpm db:seed
 */
import { config } from "dotenv";
import { createClient } from "@libsql/client";

config({ path: ".env.local", quiet: true });

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
  throw new Error("TURSO_DATABASE_URL / TURSO_AUTH_TOKEN missing from .env.local");
}

type CategoryKey =
  | "ai"
  | "security"
  | "education"
  | "commerce"
  | "institutional"
  | "content"
  | "openSource"
  | "product";

type Seed = {
  slug: string;
  repo: string | null;
  title: string;
  tagline: string;
  taglineEn: string;
  taglineDe: string;
  summary: string;
  summaryEn: string;
  summaryDe: string;
  problem: string;
  problemEn: string;
  problemDe: string;
  approach: string;
  approachEn: string;
  approachDe: string;
  impact: string;
  impactEn: string;
  impactDe: string;
  contribution: string;
  contributionEn: string;
  contributionDe: string;
  features: string[];
  featuresEn: string[];
  featuresDe: string[];
  status: "live" | "in-progress" | "exploration" | "archived";
  projectGroup: "featured" | "other" | "exploration";
  proofs: { label: string; url: string; kind: "repo" | "live" | "case-study" | "article" | "demo" }[];
  category: CategoryKey;
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  accent: "violet" | "cyan" | "lime" | "gold";
  featured: boolean;
  sortOrder: number;
  year: string;
};

const PROJECTS: Seed[] = [
  {
    slug: "ai-ugc-studio",
    repo: "ai-ugc-studio",
    title: "AI UGC Studio",
    tagline: "AI-assisted marketing production platform for scripts, UGC, and video workflows.",
    taglineEn: "AI-assisted marketing production platform for scripts, UGC, and video workflows.",
    taglineDe: "KI-gestützte Marketingplattform für Skripte, UGC und Video-Workflows.",
    summary:
      "A private web application for creators and marketers that brings UGC production, video workflows, creative assets, and project tracking into one place.",
    summaryEn:
      "A private web application for creators and marketers that brings UGC production, video workflows, creative assets, and project tracking into one place.",
    summaryDe:
      "Eine private Webanwendung für Creator und Marketer, die UGC-Produktion, Video-Workflows, Creative Assets und Projekttracking an einem Ort bündelt.",
    problem:
      "Marketing content production often requires multiple disconnected tools, making workflows slower and harder to manage.",
    problemEn:
      "Marketing content production often requires multiple disconnected tools, making workflows slower and harder to manage.",
    problemDe:
      "Die Produktion von Marketinginhalten erfordert oft mehrere getrennte Tools, was Abläufe verlangsamt und schwerer managebar macht.",
    approach:
      "Built as a modular Next.js/TypeScript application with server-side validation, secure sessions, asset handling, and integrations for AI media workflows.",
    approachEn:
      "Built as a modular Next.js/TypeScript application with server-side validation, secure sessions, asset handling, and integrations for AI media workflows.",
    approachDe:
      "Als modulare Next.js/TypeScript-Anwendung mit serverseitiger Validierung, sicheren Sessions, Asset-Handling und Integrationen für KI-Media-Workflows umgesetzt.",
    impact:
      "Provides a unified workspace from product analysis to deliverable packaging, with practical controls around inputs and uploads.",
    impactEn:
      "Provides a unified workspace from product analysis to deliverable packaging, with practical controls around inputs and uploads.",
    impactDe:
      "Bietet einen einheitlichen Arbeitsbereich von der Produktanalyse bis zum Deliverable-Packaging, mit praktischen Kontrollen für Eingaben und Uploads.",
    contribution:
      "Designed and implemented the product structure, core workflows, and integrations across the application.",
    contributionEn:
      "Designed and implemented the product structure, core workflows, and integrations across the application.",
    contributionDe:
      "Konzeption und Umsetzung der Produktstruktur, zentralen Workflows und Integrationen in der Anwendung.",
    features: [
      "UGC and marketing script workflows",
      "Video and creative asset production modules",
      "Client/project organization",
      "Server-side validation and secure upload handling",
    ],
    featuresEn: [
      "UGC and marketing script workflows",
      "Video and creative asset production modules",
      "Client/project organization",
      "Server-side validation and secure upload handling",
    ],
    featuresDe: [
      "Workflows für UGC und Marketing-Skripte",
      "Module für Video- und Creative-Asset-Produktion",
      "Kunden-/Projektorganisation",
      "Serverseitige Validierung und sicheres Upload-Handling",
    ],
    status: "live",
    projectGroup: "featured",
    proofs: [
      { label: "Live", url: "https://ai-ugc-studio-liard.vercel.app", kind: "live" },
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/ai-ugc-studio", kind: "repo" },
    ],
    category: "ai",
    stack: ["Next.js", "TypeScript", "Turso", "Drizzle", "Zod", "Remotion"],
    liveUrl: "https://ai-ugc-studio-liard.vercel.app",
    repoUrl: "https://github.com/raysnothing-sketch/ai-ugc-studio",
    accent: "violet",
    featured: true,
    sortOrder: 1,
    year: "2026",
  },
  {
    slug: "dsh-trainer",
    repo: "dsh-trainer",
    title: "DSH Trainer",
    tagline: "Standalone DSH exam preparation app with reading, listening, speaking, and writing modules.",
    taglineEn: "Standalone DSH exam preparation app with reading, listening, speaking, and writing modules.",
    taglineDe: "Eigenständige DSH-Vorbereitungs-App mit Modulen für Lesen, Hören, Sprechen und Schreiben.",
    summary:
      "A focused web app for Deutsche Sprachprüfung für den Hochschulzugang (DSH) preparation, with localized UI and structured German learning content.",
    summaryEn:
      "A focused web app for Deutsche Sprachprüfung für den Hochschulzugang (DSH) preparation, with localized UI and structured German learning content.",
    summaryDe:
      "Eine fokussierte Web-App zur Vorbereitung auf die Deutsche Sprachprüfung für den Hochschulzugang (DSH) mit lokalisierter UI und strukturierten deutschen Lerninhalten.",
    problem:
      "DSH candidates need structured practice across multiple exam skills without juggling disconnected resources.",
    problemEn:
      "DSH candidates need structured practice across multiple exam skills without juggling disconnected resources.",
    problemDe:
      "DSH-Kandidierende brauchen strukturiertes Training über mehrere Prüfungsbereiche hinweg, ohne zwischen verstreuten Ressourcen zu wechseln.",
    approach:
      "Implemented as a standalone TypeScript web app with exam simulations, skill modules, browser speech features, and a clear content structure.",
    approachEn:
      "Implemented as a standalone TypeScript web app with exam simulations, skill modules, browser speech features, and a clear content structure.",
    approachDe:
      "Als eigenständige TypeScript-Web-App mit Prüfungssimulationen, Skill-Modulen, Browser-Sprachfunktionen und klarer Inhaltsstruktur umgesetzt.",
    impact:
      "Brings reading, listening, speaking, writing, and learning resources into one consistent DSH preparation experience.",
    impactEn:
      "Brings reading, listening, speaking, writing, and learning resources into one consistent DSH preparation experience.",
    impactDe:
      "Bündelt Lesen, Hören, Sprechen, Schreiben und Lernressourcen in einer konsistenten DSH-Vorbereitungserfahrung.",
    contribution:
      "Built the application structure, content modules, and exam-practice flows as a standalone product.",
    contributionEn:
      "Built the application structure, content modules, and exam-practice flows as a standalone product.",
    contributionDe:
      "Aufbau der Anwendungsstruktur, Inhaltsmodule und Prüfungsabläufe als eigenständiges Produkt.",
    features: [
      "20 reading/scientific language simulations",
      "Listening practice with browser speech synthesis",
      "Speaking and writing practice modules",
      "Localized UI (DE/EN/FR)",
    ],
    featuresEn: [
      "20 reading/scientific language simulations",
      "Listening practice with browser speech synthesis",
      "Speaking and writing practice modules",
      "Localized UI (DE/EN/FR)",
    ],
    featuresDe: [
      "20 Simulationen für Leseverstehen/wissenschaftssprachliche Strukturen",
      "Hörtraining mit Browser-Sprachsynthese",
      "Module für Sprechen und Schreiben",
      "Lokalisierte UI (DE/EN/FR)",
    ],
    status: "live",
    projectGroup: "featured",
    proofs: [
      { label: "Live", url: "https://dsh-trainer.raysnothing.workers.dev", kind: "live" },
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/dsh-trainer", kind: "repo" },
    ],
    category: "education",
    stack: ["TypeScript", "Next.js", "Cloudflare Workers"],
    liveUrl: "https://dsh-trainer.raysnothing.workers.dev",
    repoUrl: "https://github.com/raysnothing-sketch/dsh-trainer",
    accent: "cyan",
    featured: true,
    sortOrder: 2,
    year: "2026",
  },
  {
    slug: "raylab",
    repo: "raylab",
    title: "RayLab",
    tagline: "Cybersecurity and CS learning platform with paths, labs, quizzes, and career tools.",
    taglineEn: "Cybersecurity and CS learning platform with paths, labs, quizzes, and career tools.",
    taglineDe: "Lernplattform für Cybersicherheit und Informatik mit Pfaden, Labs, Quiz und Karriere-Tools.",
    summary:
      "An educational platform that connects learning, practice, projects, and career preparation in one structured experience.",
    summaryEn:
      "An educational platform that connects learning, practice, projects, and career preparation in one structured experience.",
    summaryDe:
      "Eine Lernplattform, die Lernen, Praxis, Projekte und Karrierevorbereitung in einer strukturierten Erfahrung verbindet.",
    problem:
      "Learners often have to split theory, hands-on practice, and career preparation across separate tools.",
    problemEn:
      "Learners often have to split theory, hands-on practice, and career preparation across separate tools.",
    problemDe:
      "Lernende müssen Theorie, praktische Übungen und Karrierevorbereitung oft auf verschiedene Tools verteilen.",
    approach:
      "Built with Next.js and Turso, combining modular learning paths, interactive exercises, quizzes, project areas, and career-oriented features.",
    approachEn:
      "Built with Next.js and Turso, combining modular learning paths, interactive exercises, quizzes, project areas, and career-oriented features.",
    approachDe:
      "Mit Next.js und Turso umgesetzt, inklusive modularer Lernpfade, interaktiver Übungen, Quiz, Projektbereiche und karriereorientierter Funktionen.",
    impact:
      "Creates a single place to learn, practice, and track progress from study to career-oriented outputs.",
    impactEn:
      "Creates a single place to learn, practice, and track progress from study to career-oriented outputs.",
    impactDe:
      "Schafft einen zentralen Ort zum Lernen, Üben und Fortschritts-Tracking – vom Studium bis zu karriereorientierten Ergebnissen.",
    contribution:
      "Designed and developed the platform structure, learning modules, and product experience.",
    contributionEn:
      "Designed and developed the platform structure, learning modules, and product experience.",
    contributionDe:
      "Konzeption und Entwicklung der Plattformstruktur, Lernmodule und Produkterfahrung.",
    features: [
      "Modular learning paths and lesson reader",
      "Interactive labs, quizzes, and projects",
      "Career tools including ATS CV support",
      "Progress dashboard",
    ],
    featuresEn: [
      "Modular learning paths and lesson reader",
      "Interactive labs, quizzes, and projects",
      "Career tools including ATS CV support",
      "Progress dashboard",
    ],
    featuresDe: [
      "Modulare Lernpfade und Lektions-Reader",
      "Interaktive Labs, Quiz und Projekte",
      "Karriere-Tools inkl. ATS-CV-Unterstützung",
      "Fortschritts-Dashboard",
    ],
    status: "live",
    projectGroup: "featured",
    proofs: [
      { label: "Live", url: "https://raylab.pages.dev", kind: "live" },
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/raylab", kind: "repo" },
    ],
    category: "education",
    stack: ["Next.js", "React", "TypeScript", "Turso", "Tailwind CSS"],
    liveUrl: "https://raylab.pages.dev",
    repoUrl: "https://github.com/raysnothing-sketch/raylab",
    accent: "lime",
    featured: true,
    sortOrder: 3,
    year: "2026",
  },
  {
    slug: "portfolio-v2",
    repo: "portfolio-v2",
    title: "Portfolio V2",
    tagline: "Personal portfolio built with Next.js, TypeScript, Turso, and GitHub-synced project data.",
    taglineEn: "Personal portfolio built with Next.js, TypeScript, Turso, and GitHub-synced project data.",
    taglineDe: "Persönliches Portfolio mit Next.js, TypeScript, Turso und GitHub-synchronisierten Projektdaten.",
    summary:
      "A personal portfolio that presents projects, technical approach, and learning direction with a premium, responsive UI.",
    summaryEn:
      "A personal portfolio that presents projects, technical approach, and learning direction with a premium, responsive UI.",
    summaryDe:
      "Ein persönliches Portfolio, das Projekte, technische Arbeitsweise und Lernrichtung in einem hochwertigen, responsiven UI präsentiert.",
    problem:
      "A generic portfolio often fails to clearly communicate real projects, technical decisions, and growth direction.",
    problemEn:
      "A generic portfolio often fails to clearly communicate real projects, technical decisions, and growth direction.",
    problemDe:
      "Ein generisches Portfolio vermittelt oft nicht klar genug echte Projekte, technische Entscheidungen und Entwicklungsrichtung.",
    approach:
      "Built with Next.js App Router, TypeScript, Tailwind, Motion, Three.js, Turso/Drizzle, and GitHub data synchronization.",
    approachEn:
      "Built with Next.js App Router, TypeScript, Tailwind, Motion, Three.js, Turso/Drizzle, and GitHub data synchronization.",
    approachDe:
      "Umgesetzt mit Next.js App Router, TypeScript, Tailwind, Motion, Three.js, Turso/Drizzle und GitHub-Datensynchronisierung.",
    impact:
      "Provides a clear, maintainable portfolio foundation for presenting work, skills, and learning trajectory.",
    impactEn:
      "Provides a clear, maintainable portfolio foundation for presenting work, skills, and learning trajectory.",
    impactDe:
      "Bietet eine klare, wartbare Portfolio-Basis zur Darstellung von Arbeit, Fähigkeiten und Lernpfad.",
    contribution:
      "Designed and implemented the UI, content structure, data model, i18n, and GitHub/Turso integration.",
    contributionEn:
      "Designed and implemented the UI, content structure, data model, i18n, and GitHub/Turso integration.",
    contributionDe:
      "Design und Umsetzung von UI, Inhaltsstruktur, Datenmodell, i18n sowie GitHub/Turso-Integration.",
    features: [
      "Responsive multilingual portfolio (EN/DE/FR)",
      "GitHub-synced project data with DB overrides",
      "Project case-study presentation",
      "SEO metadata and Open Graph support",
    ],
    featuresEn: [
      "Responsive multilingual portfolio (EN/DE/FR)",
      "GitHub-synced project data with DB overrides",
      "Project case-study presentation",
      "SEO metadata and Open Graph support",
    ],
    featuresDe: [
      "Responsives mehrsprachiges Portfolio (EN/DE/FR)",
      "GitHub-synchronisierte Projektdaten mit DB-Overrides",
      "Projektpräsentation als Case Study",
      "SEO-Metadaten und Open-Graph-Unterstützung",
    ],
    status: "live",
    projectGroup: "featured",
    proofs: [
      { label: "Live", url: "https://portfolio-v2-pi-pied.vercel.app", kind: "live" },
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/portfolio-v2", kind: "repo" },
    ],
    category: "openSource",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Turso", "Drizzle"],
    liveUrl: "https://portfolio-v2-pi-pied.vercel.app",
    repoUrl: "https://github.com/raysnothing-sketch/portfolio-v2",
    accent: "gold",
    featured: true,
    sortOrder: 4,
    year: "2026",
  },
  {
    slug: "raylearn-web",
    repo: null,
    title: "RayLearn",
    tagline: "Multilingual 3D e-commerce experience with product flow and Mobile Money integration.",
    taglineEn: "Multilingual 3D e-commerce experience with product flow and Mobile Money integration.",
    taglineDe: "Mehrsprachiges 3D-E-Commerce-Erlebnis mit Produktflow und Mobile-Money-Integration.",
    summary:
      "An experimental e-commerce product combining an immersive 3D interface, multilingual content, and a practical purchase flow.",
    summaryEn:
      "An experimental e-commerce product combining an immersive 3D interface, multilingual content, and a practical purchase flow.",
    summaryDe:
      "Ein experimentelles E-Commerce-Produkt mit immersivem 3D-Interface, mehrsprachigen Inhalten und praktischem Kaufablauf.",
    problem:
      "Presenting products in an engaging way while keeping the buying journey clear and usable.",
    problemEn:
      "Presenting products in an engaging way while keeping the buying journey clear and usable.",
    problemDe:
      "Produkte ansprechend präsentieren und gleichzeitig den Kaufprozess klar und nutzbar halten.",
    approach:
      "Used Next.js, Three.js, and Drizzle to build an interactive storefront adapted to a Mobile Money context.",
    approachEn:
      "Used Next.js, Three.js, and Drizzle to build an interactive storefront adapted to a Mobile Money context.",
    approachDe:
      "Mit Next.js, Three.js und Drizzle einen interaktiven Shop umgesetzt, angepasst an einen Mobile-Money-Kontext.",
    impact:
      "Demonstrates an immersive product experience that still addresses real purchase-flow constraints.",
    impactEn:
      "Demonstrates an immersive product experience that still addresses real purchase-flow constraints.",
    impactDe:
      "Zeigt ein immersives Produkterlebnis, das dennoch reale Anforderungen des Kaufprozesses berücksichtigt.",
    contribution:
      "Implemented the product experience, 3D presentation, and commerce flow integration.",
    contributionEn:
      "Implemented the product experience, 3D presentation, and commerce flow integration.",
    contributionDe:
      "Umsetzung der Produkterfahrung, 3D-Präsentation und Integration des Commerce-Flows.",
    features: [
      "3D product presentation",
      "Multilingual user experience",
      "Purchase flow with Mobile Money context",
      "Edge-oriented deployment",
    ],
    featuresEn: [
      "3D product presentation",
      "Multilingual user experience",
      "Purchase flow with Mobile Money context",
      "Edge-oriented deployment",
    ],
    featuresDe: [
      "3D-Produktpräsentation",
      "Mehrsprachige Nutzererfahrung",
      "Kaufablauf im Mobile-Money-Kontext",
      "Edge-orientiertes Deployment",
    ],
    status: "live",
    projectGroup: "other",
    proofs: [{ label: "Live", url: "https://raylearn.org", kind: "live" }],
    category: "commerce",
    stack: ["Next.js", "Three.js", "Drizzle", "Cloudflare"],
    liveUrl: "https://raylearn.org",
    repoUrl: null,
    accent: "violet",
    featured: false,
    sortOrder: 10,
    year: "2025",
  },
  {
    slug: "deutschcampus-sciences",
    repo: null,
    title: "DeutschCampus Sciences",
    tagline: "STEM orientation portal for scientific studies in Germany.",
    taglineEn: "STEM orientation portal for scientific studies in Germany.",
    taglineDe: "MINT-Orientierungsportal für naturwissenschaftliche Studiengänge in Deutschland.",
    summary:
      "An information portal that helps students explore STEM study paths and orientation content related to Germany.",
    summaryEn:
      "An information portal that helps students explore STEM study paths and orientation content related to Germany.",
    summaryDe:
      "Ein Informationsportal, das Studierenden hilft, MINT-Studienwege und Orientierungsinhalte rund um Deutschland zu erkunden.",
    problem:
      "Orientation information for studying in Germany can be scattered and difficult to compare.",
    problemEn:
      "Orientation information for studying in Germany can be scattered and difficult to compare.",
    problemDe:
      "Orientierungsinformationen zum Studium in Deutschland sind oft verstreut und schwer vergleichbar.",
    approach:
      "Built a React/Tailwind frontend deployed on Netlify Edge for fast access to structured orientation content.",
    approachEn:
      "Built a React/Tailwind frontend deployed on Netlify Edge for fast access to structured orientation content.",
    approachDe:
      "Ein React/Tailwind-Frontend auf Netlify Edge entwickelt, für schnellen Zugriff auf strukturierte Orientierungsinhalte.",
    impact:
      "Makes STEM orientation content more accessible and easier to navigate for interested students.",
    impactEn:
      "Makes STEM orientation content more accessible and easier to navigate for interested students.",
    impactDe:
      "Macht MINT-Orientierungsinhalte zugänglicher und leichter navigierbar für interessierte Studierende.",
    contribution:
      "Built the frontend structure, content presentation, and deployment setup.",
    contributionEn:
      "Built the frontend structure, content presentation, and deployment setup.",
    contributionDe:
      "Aufbau der Frontend-Struktur, Inhaltsdarstellung und Deployment-Konfiguration.",
    features: [
      "STEM orientation content structure",
      "Fast edge deployment",
      "Responsive content navigation",
      "Clear information presentation",
    ],
    featuresEn: [
      "STEM orientation content structure",
      "Fast edge deployment",
      "Responsive content navigation",
      "Clear information presentation",
    ],
    featuresDe: [
      "Struktur für MINT-Orientierungsinhalte",
      "Schnelles Edge-Deployment",
      "Responsive Inhaltsnavigation",
      "Klare Informationsdarstellung",
    ],
    status: "live",
    projectGroup: "other",
    proofs: [{ label: "Live", url: "https://deutschcampus-sciences.netlify.app", kind: "live" }],
    category: "institutional",
    stack: ["React", "Tailwind CSS", "Netlify Edge"],
    liveUrl: "https://deutschcampus-sciences.netlify.app",
    repoUrl: null,
    accent: "cyan",
    featured: false,
    sortOrder: 11,
    year: "2025",
  },
  {
    slug: "kamfrifood",
    repo: null,
    title: "KamfriFood",
    tagline: "Food ordering web app with authentication, catalog, and edge-backed data.",
    taglineEn: "Food ordering web app with authentication, catalog, and edge-backed data.",
    taglineDe: "Web-App für Essensbestellungen mit Authentifizierung, Katalog und Edge-Datenbank.",
    summary:
      "A web ordering application focused on simple mobile-friendly ordering with account and data management.",
    summaryEn:
      "A web ordering application focused on simple mobile-friendly ordering with account and data management.",
    summaryDe:
      "Eine Web-Bestellanwendung mit Fokus auf einfache, mobilefreundliche Bestellungen inkl. Konto- und Datenverwaltung.",
    problem:
      "Food ordering needs a simple flow that works well on mobile while handling accounts and data reliably.",
    problemEn:
      "Food ordering needs a simple flow that works well on mobile while handling accounts and data reliably.",
    problemDe:
      "Essensbestellungen brauchen einen einfachen, mobil gut funktionierenden Ablauf mit zuverlässiger Konto- und Datenverwaltung.",
    approach:
      "Implemented with Next.js, Better-Auth, Drizzle, and Turso/libSQL for a typed, pragmatic full-stack setup.",
    approachEn:
      "Implemented with Next.js, Better-Auth, Drizzle, and Turso/libSQL for a typed, pragmatic full-stack setup.",
    approachDe:
      "Mit Next.js, Better-Auth, Drizzle und Turso/libSQL als pragmatisches, typisiertes Full-Stack-Setup umgesetzt.",
    impact:
      "Demonstrates a practical full-stack ordering flow with authentication and edge data persistence.",
    impactEn:
      "Demonstrates a practical full-stack ordering flow with authentication and edge data persistence.",
    impactDe:
      "Zeigt einen praktischen Full-Stack-Bestellablauf mit Authentifizierung und Edge-Datenpersistenz.",
    contribution:
      "Built the application flow, authentication integration, and data-backed ordering experience.",
    contributionEn:
      "Built the application flow, authentication integration, and data-backed ordering experience.",
    contributionDe:
      "Umsetzung des App-Flows, Authentifizierungsintegration und datenbasierten Bestellerlebnisses.",
    features: [
      "User authentication",
      "Product catalog and ordering flow",
      "Edge database persistence",
      "Mobile-friendly web interface",
    ],
    featuresEn: [
      "User authentication",
      "Product catalog and ordering flow",
      "Edge database persistence",
      "Mobile-friendly web interface",
    ],
    featuresDe: [
      "Benutzerauthentifizierung",
      "Produktkatalog und Bestellablauf",
      "Edge-Datenbank-Persistenz",
      "Mobilefreundliches Web-Interface",
    ],
    status: "live",
    projectGroup: "other",
    proofs: [{ label: "Live", url: "https://kamfrifood.raysnothing.workers.dev", kind: "live" }],
    category: "commerce",
    stack: ["Next.js", "Better-Auth", "Drizzle", "Turso"],
    liveUrl: "https://kamfrifood.raysnothing.workers.dev",
    repoUrl: null,
    accent: "lime",
    featured: false,
    sortOrder: 12,
    year: "2025",
  },
  {
    slug: "institut-tsimi-evouna",
    repo: null,
    title: "Tsimi Evouna",
    tagline: "Bilingual institutional website with enrollment flow and transactional email.",
    taglineEn: "Bilingual institutional website with enrollment flow and transactional email.",
    taglineDe: "Zweisprachige Institutionswebsite mit Anmeldeablauf und Transaktions-E-Mails.",
    summary:
      "An institutional website designed to present the school clearly and make enrollment inquiries easier online.",
    summaryEn:
      "An institutional website designed to present the school clearly and make enrollment inquiries easier online.",
    summaryDe:
      "Eine Institutionswebsite, die die Schule klar präsentiert und Online-Anmeldeanfragen erleichtert.",
    problem:
      "The institution needed a clear web presence to inform families and structure enrollment inquiries.",
    problemEn:
      "The institution needed a clear web presence to inform families and structure enrollment inquiries.",
    problemDe:
      "Die Einrichtung benötigte eine klare Webpräsenz, um Familien zu informieren und Anmeldeanfragen zu strukturieren.",
    approach:
      "Built with TanStack Start, Supabase, and Resend to support bilingual content, forms, and transactional communication.",
    approachEn:
      "Built with TanStack Start, Supabase, and Resend to support bilingual content, forms, and transactional communication.",
    approachDe:
      "Mit TanStack Start, Supabase und Resend umgesetzt, für zweisprachige Inhalte, Formulare und Transaktionskommunikation.",
    impact:
      "Centralizes institutional information and makes the enrollment journey more accessible online.",
    impactEn:
      "Centralizes institutional information and makes the enrollment journey more accessible online.",
    impactDe:
      "Zentralisiert Institutionsinformationen und macht den Anmeldeprozess online zugänglicher.",
    contribution:
      "Implemented the website structure, bilingual content flow, forms, and communication integration.",
    contributionEn:
      "Implemented the website structure, bilingual content flow, forms, and communication integration.",
    contributionDe:
      "Umsetzung der Website-Struktur, des zweisprachigen Inhaltsflusses, der Formulare und Kommunikationsintegration.",
    features: [
      "Bilingual FR/EN content",
      "Enrollment/contact flow",
      "Transactional email integration",
      "Institutional information architecture",
    ],
    featuresEn: [
      "Bilingual FR/EN content",
      "Enrollment/contact flow",
      "Transactional email integration",
      "Institutional information architecture",
    ],
    featuresDe: [
      "Zweisprachige FR/EN-Inhalte",
      "Anmelde-/Kontaktablauf",
      "Transaktions-E-Mail-Integration",
      "Informationsarchitektur für Institutionen",
    ],
    status: "live",
    projectGroup: "other",
    proofs: [{ label: "Live", url: "https://tsimievouna.xyz", kind: "live" }],
    category: "institutional",
    stack: ["TanStack Start", "Supabase", "Resend"],
    liveUrl: "https://tsimievouna.xyz",
    repoUrl: null,
    accent: "gold",
    featured: false,
    sortOrder: 13,
    year: "2025",
  },
  {
    slug: "raylearn-blog",
    repo: null,
    title: "RayLearn Blog",
    tagline: "Technical MDX blog focused on structured publishing and SEO.",
    taglineEn: "Technical MDX blog focused on structured publishing and SEO.",
    taglineDe: "Technischer MDX-Blog mit Fokus auf strukturierte Veröffentlichung und SEO.",
    summary:
      "A lightweight technical publishing space for structured articles with fast rendering and SEO-aware metadata.",
    summaryEn:
      "A lightweight technical publishing space for structured articles with fast rendering and SEO-aware metadata.",
    summaryDe:
      "Ein leichtgewichtiges technisches Publishing-Format für strukturierte Artikel mit schnellem Rendering und SEO-Metadaten.",
    problem:
      "Publishing technical content clearly requires a simple, maintainable setup with good search visibility.",
    problemEn:
      "Publishing technical content clearly requires a simple, maintainable setup with good search visibility.",
    problemDe:
      "Technische Inhalte klar zu veröffentlichen erfordert ein einfaches, wartbares Setup mit guter Sichtbarkeit.",
    approach:
      "Built with Next.js and MDX, using static/edge rendering and SEO-oriented content structure.",
    approachEn:
      "Built with Next.js and MDX, using static/edge rendering and SEO-oriented content structure.",
    approachDe:
      "Mit Next.js und MDX umgesetzt, mit statischem/Edge-Rendering und SEO-orientierter Inhaltsstruktur.",
    impact:
      "Provides a maintainable channel for sharing technical knowledge and documenting product topics.",
    impactEn:
      "Provides a maintainable channel for sharing technical knowledge and documenting product topics.",
    impactDe:
      "Bietet einen wartbaren Kanal zum Teilen von technischem Wissen und zur Dokumentation von Produktthemen.",
    contribution:
      "Set up the content structure, MDX publishing flow, and SEO-oriented presentation.",
    contributionEn:
      "Set up the content structure, MDX publishing flow, and SEO-oriented presentation.",
    contributionDe:
      "Aufbau der Inhaltsstruktur, des MDX-Publishing-Flows und der SEO-orientierten Darstellung.",
    features: [
      "MDX-based content publishing",
      "SEO-oriented metadata",
      "Fast static/edge rendering",
      "Structured technical article layout",
    ],
    featuresEn: [
      "MDX-based content publishing",
      "SEO-oriented metadata",
      "Fast static/edge rendering",
      "Structured technical article layout",
    ],
    featuresDe: [
      "MDX-basierte Inhaltsveröffentlichung",
      "SEO-orientierte Metadaten",
      "Schnelles statisches/Edge-Rendering",
      "Strukturiertes Layout für technische Artikel",
    ],
    status: "live",
    projectGroup: "other",
    proofs: [{ label: "Live", url: "https://raylearn-blog.vercel.app", kind: "live" }],
    category: "content",
    stack: ["Next.js", "MDX", "SEO"],
    liveUrl: "https://raylearn-blog.vercel.app",
    repoUrl: null,
    accent: "cyan",
    featured: false,
    sortOrder: 14,
    year: "2025",
  },
  {
    slug: "ghostnet-suite",
    repo: "ghostnet-suite",
    title: "GhostNet Suite",
    tagline: "Privacy and digital footprint exploration across multiple components and languages.",
    taglineEn: "Privacy and digital footprint exploration across multiple components and languages.",
    taglineDe: "Erkundung von Privatsphäre und digitalem Fußabdruck über mehrere Komponenten und Sprachen hinweg.",
    summary:
      "A technical exploration project around privacy and digital footprint reduction, spanning multiple services and implementation languages.",
    summaryEn:
      "A technical exploration project around privacy and digital footprint reduction, spanning multiple services and implementation languages.",
    summaryDe:
      "Ein technisches Erkundungsprojekt rund um Privatsphäre und Reduktion digitaler Fußabdrücke, über mehrere Services und Implementierungssprachen hinweg.",
    problem:
      "Privacy tooling often spans multiple surfaces and technologies, making it a useful area for technical exploration and systems learning.",
    problemEn:
      "Privacy tooling often spans multiple surfaces and technologies, making it a useful area for technical exploration and systems learning.",
    problemDe:
      "Privatsphäre-Tooling umfasst oft mehrere Oberflächen und Technologien und ist dadurch ein nützliches Feld für technische Erkundung und Systemlernen.",
    approach:
      "Explored a multi-component codebase with TypeScript, Rust, Python, and supporting scripts, using the repository as a learning and experimentation space.",
    approachEn:
      "Explored a multi-component codebase with TypeScript, Rust, Python, and supporting scripts, using the repository as a learning and experimentation space.",
    approachDe:
      "Erkundung einer Multi-Komponenten-Codebasis mit TypeScript, Rust, Python und unterstützenden Skripten als Lern- und Experimentierfeld.",
    impact:
      "Serves as a technical exploration reference for privacy-oriented systems work; it is not presented as a finished product.",
    impactEn:
      "Serves as a technical exploration reference for privacy-oriented systems work; it is not presented as a finished product.",
    impactDe:
      "Dient als technische Referenz für privatsphäreorientierte Systemarbeit; es wird nicht als fertiges Produkt dargestellt.",
    contribution:
      "Explored and documented the codebase as a technical learning project, focusing on structure, components, and privacy-oriented concepts.",
    contributionEn:
      "Explored and documented the codebase as a technical learning project, focusing on structure, components, and privacy-oriented concepts.",
    contributionDe:
      "Erkundung und Dokumentation der Codebasis als technisches Lernprojekt mit Fokus auf Struktur, Komponenten und privatsphäreorientierte Konzepte.",
    features: [
      "Multi-language codebase exploration (TypeScript, Rust, Python)",
      "Privacy and digital footprint theme",
      "Component-based repository structure",
      "Technical experimentation and documentation",
    ],
    featuresEn: [
      "Multi-language codebase exploration (TypeScript, Rust, Python)",
      "Privacy and digital footprint theme",
      "Component-based repository structure",
      "Technical experimentation and documentation",
    ],
    featuresDe: [
      "Erkundung einer mehrsprachigen Codebasis (TypeScript, Rust, Python)",
      "Thema Privatsphäre und digitaler Fußabdruck",
      "Komponentenbasierte Repository-Struktur",
      "Technische Experimente und Dokumentation",
    ],
    status: "exploration",
    projectGroup: "exploration",
    proofs: [
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/ghostnet-suite", kind: "repo" },
    ],
    category: "security",
    stack: ["TypeScript", "Rust", "Python"],
    liveUrl: null,
    repoUrl: "https://github.com/raysnothing-sketch/ghostnet-suite",
    accent: "violet",
    featured: false,
    sortOrder: 20,
    year: "2026",
  },
];

async function main() {
  const client = createClient({ url: url as string, authToken });
  const now = Math.floor(Date.now() / 1000);

  for (const project of PROJECTS) {
    await client.execute({
      sql: `INSERT INTO projects
        (slug, repo, title, tagline, tagline_en, tagline_de, summary, summary_en, summary_de,
         problem, problem_en, problem_de, approach, approach_en, approach_de, impact, impact_en, impact_de,
         contribution, contribution_en, contribution_de, features, features_en, features_de,
         status, project_group, proofs, category, stack, live_url, repo_url, accent, featured, hidden, sort_order, year, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)
        ON CONFLICT(slug) DO UPDATE SET
          repo = excluded.repo,
          title = excluded.title,
          tagline = excluded.tagline,
          tagline_en = excluded.tagline_en,
          tagline_de = excluded.tagline_de,
          summary = excluded.summary,
          summary_en = excluded.summary_en,
          summary_de = excluded.summary_de,
          problem = excluded.problem,
          problem_en = excluded.problem_en,
          problem_de = excluded.problem_de,
          approach = excluded.approach,
          approach_en = excluded.approach_en,
          approach_de = excluded.approach_de,
          impact = excluded.impact,
          impact_en = excluded.impact_en,
          impact_de = excluded.impact_de,
          contribution = excluded.contribution,
          contribution_en = excluded.contribution_en,
          contribution_de = excluded.contribution_de,
          features = excluded.features,
          features_en = excluded.features_en,
          features_de = excluded.features_de,
          status = excluded.status,
          project_group = excluded.project_group,
          proofs = excluded.proofs,
          category = excluded.category,
          stack = excluded.stack,
          live_url = excluded.live_url,
          repo_url = excluded.repo_url,
          accent = excluded.accent,
          featured = excluded.featured,
          sort_order = excluded.sort_order,
          year = excluded.year,
          updated_at = excluded.updated_at`,
      args: [
        project.slug,
        project.repo,
        project.title,
        project.tagline,
        project.taglineEn,
        project.taglineDe,
        project.summary,
        project.summaryEn,
        project.summaryDe,
        project.problem,
        project.problemEn,
        project.problemDe,
        project.approach,
        project.approachEn,
        project.approachDe,
        project.impact,
        project.impactEn,
        project.impactDe,
        project.contribution,
        project.contributionEn,
        project.contributionDe,
        JSON.stringify(project.features),
        JSON.stringify(project.featuresEn),
        JSON.stringify(project.featuresDe),
        project.status,
        project.projectGroup,
        JSON.stringify(project.proofs),
        project.category,
        JSON.stringify(project.stack),
        project.liveUrl,
        project.repoUrl,
        project.accent,
        project.featured ? 1 : 0,
        project.sortOrder,
        project.year,
        now,
      ],
    });
  }

  await client.execute({
    sql: `INSERT INTO page_views (id, count, updated_at) VALUES ('home', 0, ?)
          ON CONFLICT(id) DO NOTHING`,
    args: [now],
  });

  const { rows } = await client.execute("SELECT COUNT(*) AS total FROM projects");
  console.log(`Seed complete — ${rows[0]?.total ?? 0} projects in database.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
