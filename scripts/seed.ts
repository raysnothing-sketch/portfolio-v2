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
    tagline: "Plateforme de production marketing assistée par IA pour scripts, UGC et workflows vidéo.",
    taglineEn: "AI-assisted marketing production platform for scripts, UGC, and video workflows.",
    taglineDe: "KI-gestützte Marketingplattform für Skripte, UGC und Video-Workflows.",
    summary:
      "Application web privée pour créateurs et marketeurs qui réunit la production UGC, les workflows vidéo, les assets créatifs et le suivi de projet au même endroit.",
    summaryEn:
      "A private web application for creators and marketers that brings UGC production, video workflows, creative assets, and project tracking into one place.",
    summaryDe:
      "Eine private Webanwendung für Creator und Marketer, die UGC-Produktion, Video-Workflows, Creative Assets und Projekttracking an einem Ort bündelt.",
    problem:
      "La production de contenu marketing repose souvent sur plusieurs outils déconnectés, ce qui ralentit les workflows et complique la gestion.",
    problemEn:
      "Marketing content production often requires multiple disconnected tools, making workflows slower and harder to manage.",
    problemDe:
      "Die Produktion von Marketinginhalten erfordert oft mehrere getrennte Tools, was Abläufe verlangsamt und schwerer managebar macht.",
    approach:
      "Construite comme une application Next.js/TypeScript modulaire avec validation côté serveur, sessions sécurisées, gestion d'assets et intégrations pour les workflows médias IA.",
    approachEn:
      "Built as a modular Next.js/TypeScript application with server-side validation, secure sessions, asset handling, and integrations for AI media workflows.",
    approachDe:
      "Als modulare Next.js/TypeScript-Anwendung mit serverseitiger Validierung, sicheren Sessions, Asset-Handling und Integrationen für KI-Media-Workflows umgesetzt.",
    impact:
      "Offre un espace de travail unifié, de l'analyse produit au packaging des livrables, avec des contrôles pratiques sur les entrées et les uploads.",
    impactEn:
      "Provides a unified workspace from product analysis to deliverable packaging, with practical controls around inputs and uploads.",
    impactDe:
      "Bietet einen einheitlichen Arbeitsbereich von der Produktanalyse bis zum Deliverable-Packaging, mit praktischen Kontrollen für Eingaben und Uploads.",
    contribution:
      "Conception et implémentation de la structure produit, des workflows principaux et des intégrations dans l'application.",
    contributionEn:
      "Designed and implemented the product structure, core workflows, and integrations across the application.",
    contributionDe:
      "Konzeption und Umsetzung der Produktstruktur, zentralen Workflows und Integrationen in der Anwendung.",
    features: ["Workflows de scripts UGC et marketing", "Modules de production vidéo et d'assets créatifs", "Organisation clients/projets", "Validation côté serveur et gestion sécurisée des uploads"],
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
    tagline: "Application autonome de préparation au DSH avec modules de lecture, écoute, expression orale et écrite.",
    taglineEn: "Standalone DSH exam preparation app with reading, listening, speaking, and writing modules.",
    taglineDe: "Eigenständige DSH-Vorbereitungs-App mit Modulen für Lesen, Hören, Sprechen und Schreiben.",
    summary:
      "Application web dédiée à la préparation de la Deutsche Sprachprüfung für den Hochschulzugang (DSH), avec interface localisée et contenu d'apprentissage structuré en allemand.",
    summaryEn:
      "A focused web app for Deutsche Sprachprüfung für den Hochschulzugang (DSH) preparation, with localized UI and structured German learning content.",
    summaryDe:
      "Eine fokussierte Web-App zur Vorbereitung auf die Deutsche Sprachprüfung für den Hochschulzugang (DSH) mit lokalisierter UI und strukturierten deutschen Lerninhalten.",
    problem:
      "Les candidats au DSH ont besoin d'un entraînement structuré sur plusieurs compétences, sans devoir jongler entre des ressources dispersées.",
    problemEn:
      "DSH candidates need structured practice across multiple exam skills without juggling disconnected resources.",
    problemDe:
      "DSH-Kandidierende brauchen strukturiertes Training über mehrere Prüfungsbereiche hinweg, ohne zwischen verstreuten Ressourcen zu wechseln.",
    approach:
      "Implémentée comme une application web TypeScript autonome avec simulations d'examen, modules par compétence, fonctions vocales du navigateur et structure de contenu claire.",
    approachEn:
      "Implemented as a standalone TypeScript web app with exam simulations, skill modules, browser speech features, and a clear content structure.",
    approachDe:
      "Als eigenständige TypeScript-Web-App mit Prüfungssimulationen, Skill-Modulen, Browser-Sprachfunktionen und klarer Inhaltsstruktur umgesetzt.",
    impact:
      "Réunit lecture, écoute, expression orale, écrite et ressources d'apprentissage dans une expérience de préparation DSH cohérente.",
    impactEn:
      "Brings reading, listening, speaking, writing, and learning resources into one consistent DSH preparation experience.",
    impactDe:
      "Bündelt Lesen, Hören, Sprechen, Schreiben und Lernressourcen in einer konsistenten DSH-Vorbereitungserfahrung.",
    contribution:
      "Construction de la structure applicative, des modules de contenu et des parcours d'entraînement à l'examen en tant que produit autonome.",
    contributionEn:
      "Built the application structure, content modules, and exam-practice flows as a standalone product.",
    contributionDe:
      "Aufbau der Anwendungsstruktur, Inhaltsmodule und Prüfungsabläufe als eigenständiges Produkt.",
    features: ["20 simulations de lecture/structures scientifiques", "Entraînement à l'écoute avec synthèse vocale du navigateur", "Modules d'entraînement à l'oral et à l'écrit", "Interface localisée (DE/EN/FR)"],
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
    tagline: "Plateforme d'apprentissage cybersécurité et informatique avec parcours, labs, quiz et outils carrière.",
    taglineEn: "Cybersecurity and CS learning platform with paths, labs, quizzes, and career tools.",
    taglineDe: "Lernplattform für Cybersicherheit und Informatik mit Pfaden, Labs, Quiz und Karriere-Tools.",
    summary:
      "Plateforme éducative qui relie apprentissage, pratique, projets et préparation carrière dans une expérience structurée.",
    summaryEn:
      "An educational platform that connects learning, practice, projects, and career preparation in one structured experience.",
    summaryDe:
      "Eine Lernplattform, die Lernen, Praxis, Projekte und Karrierevorbereitung in einer strukturierten Erfahrung verbindet.",
    problem:
      "Les apprenants doivent souvent répartir théorie, pratique et préparation carrière entre plusieurs outils séparés.",
    problemEn:
      "Learners often have to split theory, hands-on practice, and career preparation across separate tools.",
    problemDe:
      "Lernende müssen Theorie, praktische Übungen und Karrierevorbereitung oft auf verschiedene Tools verteilen.",
    approach:
      "Construite avec Next.js et Turso, en combinant parcours modulaires, exercices interactifs, quiz, espaces projets et fonctionnalités orientées carrière.",
    approachEn:
      "Built with Next.js and Turso, combining modular learning paths, interactive exercises, quizzes, project areas, and career-oriented features.",
    approachDe:
      "Mit Next.js und Turso umgesetzt, inklusive modularer Lernpfade, interaktiver Übungen, Quiz, Projektbereiche und karriereorientierter Funktionen.",
    impact:
      "Crée un espace unique pour apprendre, pratiquer et suivre sa progression, de l'étude aux livrables orientés carrière.",
    impactEn:
      "Creates a single place to learn, practice, and track progress from study to career-oriented outputs.",
    impactDe:
      "Schafft einen zentralen Ort zum Lernen, Üben und Fortschritts-Tracking – vom Studium bis zu karriereorientierten Ergebnissen.",
    contribution:
      "Conception et développement de la structure de la plateforme, des modules d'apprentissage et de l'expérience produit.",
    contributionEn:
      "Designed and developed the platform structure, learning modules, and product experience.",
    contributionDe:
      "Konzeption und Entwicklung der Plattformstruktur, Lernmodule und Produkterfahrung.",
    features: ["Parcours modulaires et lecteur de leçons", "Labs interactifs, quiz et projets", "Outils carrière dont support CV ATS", "Tableau de bord de progression"],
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
    tagline: "Portfolio personnel construit avec Next.js, TypeScript, Turso et données projet synchronisées depuis GitHub.",
    taglineEn: "Personal portfolio built with Next.js, TypeScript, Turso, and GitHub-synced project data.",
    taglineDe: "Persönliches Portfolio mit Next.js, TypeScript, Turso und GitHub-synchronisierten Projektdaten.",
    summary:
      "Portfolio personnel qui présente des projets, une approche technique et une direction d'apprentissage dans une interface premium et responsive.",
    summaryEn:
      "A personal portfolio that presents projects, technical approach, and learning direction with a premium, responsive UI.",
    summaryDe:
      "Ein persönliches Portfolio, das Projekte, technische Arbeitsweise und Lernrichtung in einem hochwertigen, responsiven UI präsentiert.",
    problem:
      "Un portfolio générique communique souvent mal les projets réels, les décisions techniques et la trajectoire de progression.",
    problemEn:
      "A generic portfolio often fails to clearly communicate real projects, technical decisions, and growth direction.",
    problemDe:
      "Ein generisches Portfolio vermittelt oft nicht klar genug echte Projekte, technische Entscheidungen und Entwicklungsrichtung.",
    approach:
      "Construit avec Next.js App Router, TypeScript, Tailwind, Motion, Three.js, Turso/Drizzle et synchronisation des données GitHub.",
    approachEn:
      "Built with Next.js App Router, TypeScript, Tailwind, Motion, Three.js, Turso/Drizzle, and GitHub data synchronization.",
    approachDe:
      "Umgesetzt mit Next.js App Router, TypeScript, Tailwind, Motion, Three.js, Turso/Drizzle und GitHub-Datensynchronisierung.",
    impact:
      "Offre une base de portfolio claire et maintenable pour présenter le travail, les compétences et la trajectoire d'apprentissage.",
    impactEn:
      "Provides a clear, maintainable portfolio foundation for presenting work, skills, and learning trajectory.",
    impactDe:
      "Bietet eine klare, wartbare Portfolio-Basis zur Darstellung von Arbeit, Fähigkeiten und Lernpfad.",
    contribution:
      "Conception et implémentation de l'UI, de la structure de contenu, du modèle de données, de l'i18n et de l'intégration GitHub/Turso.",
    contributionEn:
      "Designed and implemented the UI, content structure, data model, i18n, and GitHub/Turso integration.",
    contributionDe:
      "Design und Umsetzung von UI, Inhaltsstruktur, Datenmodell, i18n sowie GitHub/Turso-Integration.",
    features: ["Portfolio multilingue responsive (EN/DE/FR)", "Données projet synchronisées GitHub avec overrides DB", "Présentation des projets en cas d'étude", "Métadonnées SEO et support Open Graph"],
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
    tagline: "Expérience e-commerce 3D multilingue avec parcours produit et intégration Mobile Money.",
    taglineEn: "Multilingual 3D e-commerce experience with product flow and Mobile Money integration.",
    taglineDe: "Mehrsprachiges 3D-E-Commerce-Erlebnis mit Produktflow und Mobile-Money-Integration.",
    summary:
      "Produit e-commerce expérimental combinant interface 3D immersive, contenu multilingue et parcours d'achat pratique.",
    summaryEn:
      "An experimental e-commerce product combining an immersive 3D interface, multilingual content, and a practical purchase flow.",
    summaryDe:
      "Ein experimentelles E-Commerce-Produkt mit immersivem 3D-Interface, mehrsprachigen Inhalten und praktischem Kaufablauf.",
    problem:
      "Présenter des produits de manière engageante tout en gardant un parcours d'achat clair et utilisable.",
    problemEn:
      "Presenting products in an engaging way while keeping the buying journey clear and usable.",
    problemDe:
      "Produkte ansprechend präsentieren und gleichzeitig den Kaufprozess klar und nutzbar halten.",
    approach:
      "Utilisation de Next.js, Three.js et Drizzle pour construire une vitrine interactive adaptée à un contexte Mobile Money.",
    approachEn:
      "Used Next.js, Three.js, and Drizzle to build an interactive storefront adapted to a Mobile Money context.",
    approachDe:
      "Mit Next.js, Three.js und Drizzle einen interaktiven Shop umgesetzt, angepasst an einen Mobile-Money-Kontext.",
    impact:
      "Démontre une expérience produit immersive qui répond tout de même à des contraintes réelles de parcours d'achat.",
    impactEn:
      "Demonstrates an immersive product experience that still addresses real purchase-flow constraints.",
    impactDe:
      "Zeigt ein immersives Produkterlebnis, das dennoch reale Anforderungen des Kaufprozesses berücksichtigt.",
    contribution:
      "Implémentation de l'expérience produit, de la présentation 3D et de l'intégration du flux e-commerce.",
    contributionEn:
      "Implemented the product experience, 3D presentation, and commerce flow integration.",
    contributionDe:
      "Umsetzung der Produkterfahrung, 3D-Präsentation und Integration des Commerce-Flows.",
    features: ["Présentation produit en 3D", "Expérience utilisateur multilingue", "Parcours d'achat adapté au contexte Mobile Money", "Déploiement orienté edge"],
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
    tagline: "Portail d'orientation STEM pour les études scientifiques en Allemagne.",
    taglineEn: "STEM orientation portal for scientific studies in Germany.",
    taglineDe: "MINT-Orientierungsportal für naturwissenschaftliche Studiengänge in Deutschland.",
    summary:
      "Portail d'information qui aide les étudiants à explorer les parcours STEM et les contenus d'orientation liés à l'Allemagne.",
    summaryEn:
      "An information portal that helps students explore STEM study paths and orientation content related to Germany.",
    summaryDe:
      "Ein Informationsportal, das Studierenden hilft, MINT-Studienwege und Orientierungsinhalte rund um Deutschland zu erkunden.",
    problem:
      "Les informations d'orientation pour étudier en Allemagne peuvent être dispersées et difficiles à comparer.",
    problemEn:
      "Orientation information for studying in Germany can be scattered and difficult to compare.",
    problemDe:
      "Orientierungsinformationen zum Studium in Deutschland sind oft verstreut und schwer vergleichbar.",
    approach:
      "Construction d'un frontend React/Tailwind déployé sur Netlify Edge pour un accès rapide à un contenu d'orientation structuré.",
    approachEn:
      "Built a React/Tailwind frontend deployed on Netlify Edge for fast access to structured orientation content.",
    approachDe:
      "Ein React/Tailwind-Frontend auf Netlify Edge entwickelt, für schnellen Zugriff auf strukturierte Orientierungsinhalte.",
    impact:
      "Rend le contenu d'orientation STEM plus accessible et plus facile à parcourir pour les étudiants intéressés.",
    impactEn:
      "Makes STEM orientation content more accessible and easier to navigate for interested students.",
    impactDe:
      "Macht MINT-Orientierungsinhalte zugänglicher und leichter navigierbar für interessierte Studierende.",
    contribution:
      "Construction de la structure frontend, de la présentation du contenu et de la configuration de déploiement.",
    contributionEn:
      "Built the frontend structure, content presentation, and deployment setup.",
    contributionDe:
      "Aufbau der Frontend-Struktur, Inhaltsdarstellung und Deployment-Konfiguration.",
    features: ["Structure de contenu d'orientation STEM", "Déploiement edge rapide", "Navigation responsive du contenu", "Présentation claire de l'information"],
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
    tagline: "Application web de commande alimentaire avec authentification, catalogue et données edge.",
    taglineEn: "Food ordering web app with authentication, catalog, and edge-backed data.",
    taglineDe: "Web-App für Essensbestellungen mit Authentifizierung, Katalog und Edge-Datenbank.",
    summary:
      "Application de commande web axée sur un parcours simple et mobile-friendly avec gestion des comptes et des données.",
    summaryEn:
      "A web ordering application focused on simple mobile-friendly ordering with account and data management.",
    summaryDe:
      "Eine Web-Bestellanwendung mit Fokus auf einfache, mobilefreundliche Bestellungen inkl. Konto- und Datenverwaltung.",
    problem:
      "La commande alimentaire nécessite un flux simple, efficace sur mobile, tout en gérant comptes et données de manière fiable.",
    problemEn:
      "Food ordering needs a simple flow that works well on mobile while handling accounts and data reliably.",
    problemDe:
      "Essensbestellungen brauchen einen einfachen, mobil gut funktionierenden Ablauf mit zuverlässiger Konto- und Datenverwaltung.",
    approach:
      "Implémentée avec Next.js, Better-Auth, Drizzle et Turso/libSQL pour une configuration full-stack typée et pragmatique.",
    approachEn:
      "Implemented with Next.js, Better-Auth, Drizzle, and Turso/libSQL for a typed, pragmatic full-stack setup.",
    approachDe:
      "Mit Next.js, Better-Auth, Drizzle und Turso/libSQL als pragmatisches, typisiertes Full-Stack-Setup umgesetzt.",
    impact:
      "Démontre un flux de commande full-stack pratique avec authentification et persistance de données edge.",
    impactEn:
      "Demonstrates a practical full-stack ordering flow with authentication and edge data persistence.",
    impactDe:
      "Zeigt einen praktischen Full-Stack-Bestellablauf mit Authentifizierung und Edge-Datenpersistenz.",
    contribution:
      "Construction du flux applicatif, intégration de l'authentification et expérience de commande connectée aux données.",
    contributionEn:
      "Built the application flow, authentication integration, and data-backed ordering experience.",
    contributionDe:
      "Umsetzung des App-Flows, Authentifizierungsintegration und datenbasierten Bestellerlebnisses.",
    features: ["Authentification utilisateur", "Catalogue produit et parcours de commande", "Persistance de données edge", "Interface web mobile-friendly"],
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
    tagline: "Site institutionnel bilingue avec parcours d'inscription et email transactionnel.",
    taglineEn: "Bilingual institutional website with enrollment flow and transactional email.",
    taglineDe: "Zweisprachige Institutionswebsite mit Anmeldeablauf und Transaktions-E-Mails.",
    summary:
      "Site institutionnel conçu pour présenter clairement l'établissement et faciliter les demandes d'inscription en ligne.",
    summaryEn:
      "An institutional website designed to present the school clearly and make enrollment inquiries easier online.",
    summaryDe:
      "Eine Institutionswebsite, die die Schule klar präsentiert und Online-Anmeldeanfragen erleichtert.",
    problem:
      "L'établissement avait besoin d'une présence web claire pour informer les familles et structurer les demandes d'inscription.",
    problemEn:
      "The institution needed a clear web presence to inform families and structure enrollment inquiries.",
    problemDe:
      "Die Einrichtung benötigte eine klare Webpräsenz, um Familien zu informieren und Anmeldeanfragen zu strukturieren.",
    approach:
      "Construit avec TanStack Start, Supabase et Resend pour supporter le contenu bilingue, les formulaires et la communication transactionnelle.",
    approachEn:
      "Built with TanStack Start, Supabase, and Resend to support bilingual content, forms, and transactional communication.",
    approachDe:
      "Mit TanStack Start, Supabase und Resend umgesetzt, für zweisprachige Inhalte, Formulare und Transaktionskommunikation.",
    impact:
      "Centralise l'information institutionnelle et rend le parcours d'inscription plus accessible en ligne.",
    impactEn:
      "Centralizes institutional information and makes the enrollment journey more accessible online.",
    impactDe:
      "Zentralisiert Institutionsinformationen und macht den Anmeldeprozess online zugänglicher.",
    contribution:
      "Implémentation de la structure du site, du flux de contenu bilingue, des formulaires et de l'intégration de communication.",
    contributionEn:
      "Implemented the website structure, bilingual content flow, forms, and communication integration.",
    contributionDe:
      "Umsetzung der Website-Struktur, des zweisprachigen Inhaltsflusses, der Formulare und Kommunikationsintegration.",
    features: ["Contenu bilingue FR/EN", "Parcours d'inscription/contact", "Intégration d'emails transactionnels", "Architecture d'information institutionnelle"],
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
    tagline: "Blog technique MDX axé sur la publication structurée et le SEO.",
    taglineEn: "Technical MDX blog focused on structured publishing and SEO.",
    taglineDe: "Technischer MDX-Blog mit Fokus auf strukturierte Veröffentlichung und SEO.",
    summary:
      "Espace de publication technique léger pour des articles structurés, avec rendu rapide et métadonnées orientées SEO.",
    summaryEn:
      "A lightweight technical publishing space for structured articles with fast rendering and SEO-aware metadata.",
    summaryDe:
      "Ein leichtgewichtiges technisches Publishing-Format für strukturierte Artikel mit schnellem Rendering und SEO-Metadaten.",
    problem:
      "Publier du contenu technique clairement nécessite une configuration simple, maintenable et bien visible dans les moteurs de recherche.",
    problemEn:
      "Publishing technical content clearly requires a simple, maintainable setup with good search visibility.",
    problemDe:
      "Technische Inhalte klar zu veröffentlichen erfordert ein einfaches, wartbares Setup mit guter Sichtbarkeit.",
    approach:
      "Construit avec Next.js et MDX, en utilisant un rendu statique/edge et une structure de contenu orientée SEO.",
    approachEn:
      "Built with Next.js and MDX, using static/edge rendering and SEO-oriented content structure.",
    approachDe:
      "Mit Next.js und MDX umgesetzt, mit statischem/Edge-Rendering und SEO-orientierter Inhaltsstruktur.",
    impact:
      "Fournit un canal maintenable pour partager des connaissances techniques et documenter des sujets produit.",
    impactEn:
      "Provides a maintainable channel for sharing technical knowledge and documenting product topics.",
    impactDe:
      "Bietet einen wartbaren Kanal zum Teilen von technischem Wissen und zur Dokumentation von Produktthemen.",
    contribution:
      "Mise en place de la structure de contenu, du flux de publication MDX et de la présentation orientée SEO.",
    contributionEn:
      "Set up the content structure, MDX publishing flow, and SEO-oriented presentation.",
    contributionDe:
      "Aufbau der Inhaltsstruktur, des MDX-Publishing-Flows und der SEO-orientierten Darstellung.",
    features: ["Publication de contenu basée sur MDX", "Métadonnées orientées SEO", "Rendu statique/edge rapide", "Mise en page structurée pour articles techniques"],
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
    tagline: "Exploration technique autour de la confidentialité et de l'empreinte numérique sur plusieurs composants et langages.",
    taglineEn: "Privacy and digital footprint exploration across multiple components and languages.",
    taglineDe: "Erkundung von Privatsphäre und digitalem Fußabdruck über mehrere Komponenten und Sprachen hinweg.",
    summary:
      "Projet d'exploration technique autour de la confidentialité et de la réduction de l'empreinte numérique, couvrant plusieurs services et langages d'implémentation.",
    summaryEn:
      "A technical exploration project around privacy and digital footprint reduction, spanning multiple services and implementation languages.",
    summaryDe:
      "Ein technisches Erkundungsprojekt rund um Privatsphäre und Reduktion digitaler Fußabdrücke, über mehrere Services und Implementierungssprachen hinweg.",
    problem:
      "Les outils orientés confidentialité couvrent souvent plusieurs surfaces et technologies, ce qui en fait un terrain utile pour l'exploration technique et l'apprentissage système.",
    problemEn:
      "Privacy tooling often spans multiple surfaces and technologies, making it a useful area for technical exploration and systems learning.",
    problemDe:
      "Privatsphäre-Tooling umfasst oft mehrere Oberflächen und Technologien und ist dadurch ein nützliches Feld für technische Erkundung und Systemlernen.",
    approach:
      "Exploration d'une base de code multi-composants avec TypeScript, Rust, Python et scripts de support, utilisée comme espace d'apprentissage et d'expérimentation.",
    approachEn:
      "Explored a multi-component codebase with TypeScript, Rust, Python, and supporting scripts, using the repository as a learning and experimentation space.",
    approachDe:
      "Erkundung einer Multi-Komponenten-Codebasis mit TypeScript, Rust, Python und unterstützenden Skripten als Lern- und Experimentierfeld.",
    impact:
      "Sert de référence d'exploration technique pour le travail système orienté confidentialité ; il n'est pas présenté comme un produit fini.",
    impactEn:
      "Serves as a technical exploration reference for privacy-oriented systems work; it is not presented as a finished product.",
    impactDe:
      "Dient als technische Referenz für privatsphäreorientierte Systemarbeit; es wird nicht als fertiges Produkt dargestellt.",
    contribution:
      "Exploration et documentation de la base de code comme projet d'apprentissage technique, avec un focus sur la structure, les composants et les concepts de confidentialité.",
    contributionEn:
      "Explored and documented the codebase as a technical learning project, focusing on structure, components, and privacy-oriented concepts.",
    contributionDe:
      "Erkundung und Dokumentation der Codebasis als technisches Lernprojekt mit Fokus auf Struktur, Komponenten und privatsphäreorientierte Konzepte.",
    features: ["Exploration d'une base de code multi-langages (TypeScript, Rust, Python)", "Thème confidentialité et empreinte numérique", "Structure de dépôt basée sur des composants", "Expérimentation technique et documentation"],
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
