/**
 * Seed de la base Turso : habillage des dépôts GitHub + projets manuels.
 * Usage : pnpm db:seed
 */
import { config } from "dotenv";
import { createClient } from "@libsql/client";

config({ path: ".env.local", quiet: true });

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
  throw new Error("TURSO_DATABASE_URL / TURSO_AUTH_TOKEN absents de .env.local");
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
  proofs: { label: string; url: string; kind: "repo" | "live" | "case-study" | "article" | "demo" }[];
  category: CategoryKey;
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  accent: "violet" | "cyan" | "lime";
  featured: boolean;
  sortOrder: number;
  year: string;
};

const PROJECTS: Seed[] = [
  {
    slug: "ai-ugc-studio",
    repo: "ai-ugc-studio",
    title: "AI UGC Studio",
    tagline:
      "Plateforme web de production marketing assistée par IA : scripts, UGC, vidéo cinématique et workflows Product-to-Ad.",
    taglineEn:
      "AI-assisted marketing production web platform: scripts, UGC, cinematic video, and Product-to-Ad workflows.",
    taglineDe:
      "KI-gestützte Webplattform für Marketingproduktion: Skripte, UGC, cinematische Videos und Product-to-Ad-Workflows.",
    summary:
      "Application web privée pour un créateur/marketeur: elle centralise la production UGC, le studio vidéo, les assets créatifs, la gestion client/projet et le suivi business.",
    summaryEn:
      "Private web application for a creator/marketer: it centralizes UGC production, video studio, creative assets, client/project management, and business tracking.",
    summaryDe:
      "Private Webanwendung für Creator/Marketer: Sie bündelt UGC-Produktion, Videostudio, Creative Assets, Kunden-/Projektmanagement und Business-Tracking.",
    problem:
      "La production de contenu marketing multi-format demande souvent plusieurs outils séparés, ce qui ralentit l’exécution et rend le suivi difficile.",
    problemEn:
      "Multi-format marketing content production often requires separate tools, slowing execution and making tracking difficult.",
    problemDe:
      "Die Produktion von Multi-Format-Marketinginhalten erfordert oft getrennte Tools, was die Umsetzung verlangsamt und das Tracking erschwert.",
    approach:
      "Next.js/TypeScript avec modules métier intégrés, validation Zod, sessions HMAC-SHA256, rate limiting, contrôle magic bytes, Turso/Drizzle, R2, Remotion 9:16 et intégrations IA (HeyGen, ElevenLabs, OpenAI TTS, Runway, MuseTalk).",
    approachEn:
      "Next.js/TypeScript with integrated business modules, Zod validation, HMAC-SHA256 sessions, rate limiting, magic-byte checks, Turso/Drizzle, R2, Remotion 9:16, and AI integrations (HeyGen, ElevenLabs, OpenAI TTS, Runway, MuseTalk).",
    approachDe:
      "Next.js/TypeScript mit integrierten Business-Modulen, Zod-Validierung, HMAC-SHA256-Sessions, Rate Limiting, Magic-Byte-Prüfungen, Turso/Drizzle, R2, Remotion 9:16 und KI-Integrationen (HeyGen, ElevenLabs, OpenAI TTS, Runway, MuseTalk).",
    impact:
      "Un flux de production unifié, de l’analyse produit au packaging des livrables, avec des contrôles de sécurité côté serveur sur les entrées et uploads.",
    impactEn:
      "A unified production flow from product analysis to deliverable packaging, with server-side security controls on inputs and uploads.",
    impactDe:
      "Ein vereinheitlichter Produktionsfluss von der Produktanalyse bis zum Packaging der Deliverables, mit serverseitigen Sicherheitskontrollen für Eingaben und Uploads.",
    proofs: [
      { label: "Live", url: "https://ai-ugc-studio-liard.vercel.app", kind: "live" },
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/ai-ugc-studio", kind: "repo" },
    ],
    category: "ai",
    stack: ["Next.js 15", "TypeScript", "Remotion", "Turso", "Drizzle", "Zod"],
    liveUrl: "https://ai-ugc-studio-liard.vercel.app",
    repoUrl: "https://github.com/raysnothing-sketch/ai-ugc-studio",
    accent: "violet",
    featured: true,
    sortOrder: 1,
    year: "2026",
  },
  {
    slug: "ghostnet-suite",
    repo: "ghostnet-suite",
    title: "GhostNet Suite",
    tagline:
      "Suite desktop de confidentialité : routage Tor fail-closed, standardisation d’empreintes et audit d’exposition local-first.",
    taglineEn:
      "Privacy desktop suite: fail-closed Tor routing, fingerprint standardization, and local-first exposure auditing.",
    taglineDe:
      "Desktop-Suite für Privatsphäre: fail-closed Tor-Routing, Fingerprint-Standardisierung und lokales Exposure-Auditing.",
    summary:
      "Plateforme open source orientée privacy engineering, combinant desktop Tauri, agent Rust, navigateur Chromium patché et scanner d’exposition.",
    summaryEn:
      "Open-source privacy engineering platform combining a Tauri desktop app, Rust agent, patched Chromium browser, and exposure scanner.",
    summaryDe:
      "Open-Source-Plattform für Privacy Engineering mit Tauri-Desktop-App, Rust-Agent, gepatchtem Chromium-Browser und Exposure-Scanner.",
    problem:
      "Les usages sensibles exposent souvent métadonnées, empreintes navigateur et fuites réseau via des configurations par défaut insuffisantes.",
    problemEn:
      "Sensitive workflows often expose metadata, browser fingerprints, and network leaks through insufficient default configurations.",
    problemDe:
      "Sensible Workflows legen durch unzureichende Standardkonfigurationen häufig Metadaten, Browser-Fingerprints und Netzwerk-Leaks offen.",
    approach:
      "Architecture local-first (AGPL-3.0): Tauri 2/React 19, agent Rust/Tokio, SQLite chiffré via keyring OS, proxy fail-closed SOCKS5/SOCKS5h/HTTP/WireGuard, kill switch, protection DNS/QUIC, standardisation fingerprint et profils isolés.",
    approachEn:
      "Local-first architecture (AGPL-3.0): Tauri 2/React 19, Rust/Tokio agent, OS-keyring-encrypted SQLite, fail-closed SOCKS5/SOCKS5h/HTTP/WireGuard proxy, kill switch, DNS/QUIC protections, fingerprint standardization, and isolated profiles.",
    approachDe:
      "Local-first-Architektur (AGPL-3.0): Tauri 2/React 19, Rust/Tokio-Agent, über OS-Keyring verschlüsseltes SQLite, fail-closed SOCKS5/SOCKS5h/HTTP/WireGuard-Proxy, Kill Switch, DNS/QUIC-Schutz, Fingerprint-Standardisierung und isolierte Profile.",
    impact:
      "Réduit la surface d’exposition par défaut et fournit des contrôles vérifiables (audit JSON, scanner IP/DNS/WebRTC, profils jetables) sans télémétrie distante.",
    impactEn:
      "Reduces default exposure surface and provides verifiable controls (JSON audit, IP/DNS/WebRTC scanner, disposable profiles) with no remote telemetry.",
    impactDe:
      "Reduziert die Standard-Exposure-Fläche und bietet überprüfbare Kontrollen (JSON-Audit, IP/DNS/WebRTC-Scanner, Wegwerfprofile) ohne Remote-Telemetrie.",
    proofs: [
      { label: "Live", url: "https://furybrowser.dev", kind: "live" },
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/ghostnet-suite", kind: "repo" },
    ],
    category: "security",
    stack: ["Tauri 2", "Rust", "React 19", "Tor", "Chromium", "SQLite"],
    liveUrl: "https://furybrowser.dev",
    repoUrl: "https://github.com/raysnothing-sketch/ghostnet-suite",
    accent: "cyan",
    featured: true,
    sortOrder: 2,
    year: "2026",
  },
  {
    slug: "raylab",
    repo: "raylab",
    title: "RayLab Platform",
    tagline:
      "Plateforme d’apprentissage cybersécurité et informatique : parcours, labs, quiz, projets, CV ATS et dashboard.",
    taglineEn:
      "Cybersecurity and CS learning platform: paths, labs, quizzes, projects, ATS CV builder, and dashboard.",
    taglineDe:
      "Lernplattform für Cybersicherheit und Informatik: Lernpfade, Labs, Quiz, Projekte, ATS-CV und Dashboard.",
    summary:
      "Plateforme éducative Next.js/Turso couvrant apprentissage, pratique, projets, carrière et suivi de progression en modes personnel/public.",
    summaryEn:
      "Educational Next.js/Turso platform covering learning, practice, projects, career, and progress tracking in personal/public modes.",
    summaryDe:
      "Next.js/Turso-Lernplattform für Lernen, Praxis, Projekte, Karriere und Fortschritts-Tracking im persönlichen/öffentlichen Modus.",
    problem:
      "Les apprenants ont besoin d’un environnement structuré qui relie théorie, pratique technique et préparation carrière sans multiplier les outils.",
    problemEn:
      "Learners need a structured environment that connects theory, technical practice, and career preparation without multiplying tools.",
    problemDe:
      "Lernende brauchen eine strukturierte Umgebung, die Theorie, technische Praxis und Karrierevorbereitung verbindet, ohne viele Tools zu benötigen.",
    approach:
      "Next.js 15/React 19 avec Turso/libSQL, parcours modulaires, lecteur de leçons, exercices interactifs, quiz évalués côté serveur, hub projets, générateur CV ATS (FR/UE/DE), certifications, dashboard et tiroir labo IA.",
    approachEn:
      "Next.js 15/React 19 with Turso/libSQL, modular paths, lesson reader, interactive exercises, server-evaluated quizzes, project hub, ATS CV generator (FR/EU/DE), certifications, dashboard, and AI lab drawer.",
    approachDe:
      "Next.js 15/React 19 mit Turso/libSQL, modularen Pfaden, Lektions-Reader, interaktiven Übungen, serverseitig ausgewerteten Quiz, Projekt-Hub, ATS-CV-Generator (FR/EU/DE), Zertifizierungen, Dashboard und KI-Lab-Drawer.",
    impact:
      "Offre un parcours complet et traçable, de l’apprentissage aux livrables carrière, avec une base technique moderne et extensible.",
    impactEn:
      "Provides a complete, trackable journey from learning to career deliverables on a modern, extensible technical base.",
    impactDe:
      "Bietet einen vollständigen, nachvollziehbaren Weg vom Lernen bis zu Karriere-Deliverables auf moderner, erweiterbarer technischer Basis.",
    proofs: [
      { label: "Live", url: "https://raylab.pages.dev", kind: "live" },
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/raylab", kind: "repo" },
    ],
    category: "education",
    stack: ["Next.js 15", "React 19", "Turso", "Tailwind", "TypeScript"],
    liveUrl: "https://raylab.pages.dev",
    repoUrl: "https://github.com/raysnothing-sketch/raylab",
    accent: "lime",
    featured: true,
    sortOrder: 3,
    year: "2026",
  },
  {
    slug: "raylearn-web",
    repo: null,
    title: "RayLearn Web",
    tagline:
      "E-commerce 3D multilingue avec Three.js, parcours d’achat et intégration paiement Mobile Money.",
    taglineEn:
      "Multilingual 3D e-commerce with Three.js, purchase flow, and Mobile Money payment integration.",
    taglineDe:
      "Mehrsprachiger 3D-E-Commerce mit Three.js, Kaufprozess und Mobile-Money-Zahlungsintegration.",
    summary:
      "Projet e-commerce expérimental combinant interface 3D, contenu multilingue et logique de commande.",
    summaryEn:
      "Experimental e-commerce project combining a 3D interface, multilingual content, and ordering logic.",
    summaryDe:
      "Experimentelles E-Commerce-Projekt mit 3D-Interface, mehrsprachigen Inhalten und Bestelllogik.",
    problem:
      "Présenter un catalogue produit de façon engageante tout en gardant un parcours d’achat compréhensible.",
    problemEn:
      "Present a product catalog in an engaging way while keeping the purchase flow understandable.",
    problemDe:
      "Einen Produktkatalog ansprechend präsentieren und gleichzeitig den Kaufprozess verständlich halten.",
    approach:
      "Next.js 15, scènes Three.js, Drizzle ORM et intégration de paiement adaptée au contexte Mobile Money.",
    approachEn:
      "Next.js 15, Three.js scenes, Drizzle ORM, and payment integration adapted to a Mobile Money context.",
    approachDe:
      "Next.js 15, Three.js-Szenen, Drizzle ORM und an den Mobile-Money-Kontext angepasste Zahlungsintegration.",
    impact:
      "Démontre la capacité à livrer une expérience produit immersive avec des contraintes métier concrètes.",
    impactEn:
      "Demonstrates the ability to deliver an immersive product experience under real business constraints.",
    impactDe:
      "Zeigt die Fähigkeit, ein immersives Produkterlebnis unter realen Geschäftsanforderungen umzusetzen.",
    proofs: [{ label: "Live", url: "https://raylearn.org", kind: "live" }],
    category: "commerce",
    stack: ["Next.js 15", "Three.js", "Drizzle", "Cloudflare"],
    liveUrl: "https://raylearn.org",
    repoUrl: null,
    accent: "violet",
    featured: false,
    sortOrder: 10,
    year: "2025",
  },
  {
    slug: "raylearn-blog",
    repo: null,
    title: "RayLearn Blog",
    tagline: "Blog technique MDX orienté SEO et publication statique edge.",
    taglineEn: "Technical MDX blog focused on SEO and edge static publishing.",
    taglineDe: "Technischer MDX-Blog mit Fokus auf SEO und statisches Edge-Publishing.",
    summary:
      "Espace de publication technique pour articles structurés, avec rendu rapide et métadonnées SEO.",
    summaryEn:
      "Technical publishing space for structured articles, with fast rendering and SEO metadata.",
    summaryDe:
      "Technischer Publikationsbereich für strukturierte Artikel mit schnellem Rendering und SEO-Metadaten.",
    problem:
      "Publier du contenu technique de façon claire, maintenable et bien référencée.",
    problemEn: "Publish technical content clearly, maintainably, and with good search visibility.",
    problemDe: "Technische Inhalte klar, wartbar und mit guter Sichtbarkeit veröffentlichen.",
    approach:
      "Next.js avec MDX, rendu statique/edge et structure de contenu orientée SEO.",
    approachEn: "Next.js with MDX, static/edge rendering, and SEO-oriented content structure.",
    approachDe: "Next.js mit MDX, statischem/Edge-Rendering und SEO-orientierter Inhaltsstruktur.",
    impact:
      "Support de publication léger pour partager des connaissances techniques et documenter des sujets produits.",
    impactEn:
      "Lightweight publishing support for sharing technical knowledge and documenting product topics.",
    impactDe:
      "Leichtgewichtiges Publishing-Format zum Teilen von technischem Wissen und Dokumentieren von Produktthemen.",
    proofs: [{ label: "Live", url: "https://raylearn-blog.vercel.app", kind: "live" }],
    category: "content",
    stack: ["Next.js", "MDX", "SEO"],
    liveUrl: "https://raylearn-blog.vercel.app",
    repoUrl: null,
    accent: "cyan",
    featured: false,
    sortOrder: 11,
    year: "2025",
  },
  {
    slug: "institut-tsimi-evouna",
    repo: null,
    title: "Institut Bilingue Tsimi Evouna",
    tagline:
      "Site institutionnel bilingue FR/EN avec parcours d’inscription et emails transactionnels.",
    taglineEn:
      "Bilingual FR/EN institutional website with enrollment flow and transactional emails.",
    taglineDe:
      "Zweisprachige FR/EN-Institutionswebsite mit Anmeldeprozess und Transaktions-E-Mails.",
    summary:
      "Site web institutionnel pour présenter l’établissement et faciliter les demandes d’inscription.",
    summaryEn:
      "Institutional website to present the organization and facilitate enrollment requests.",
    summaryDe:
      "Institutionswebsite zur Präsentation der Einrichtung und Vereinfachung von Anfragen zur Anmeldung.",
    problem:
      "L’établissement avait besoin d’une présence web claire pour informer les familles et structurer les inscriptions.",
    problemEn:
      "The institution needed a clear web presence to inform families and structure enrollments.",
    problemDe:
      "Die Einrichtung benötigte eine klare Webpräsenz, um Familien zu informieren und Anmeldungen zu strukturieren.",
    approach:
      "TanStack Start, Supabase et Resend pour un site bilingue avec formulaires et communication transactionnelle.",
    approachEn:
      "TanStack Start, Supabase, and Resend for a bilingual site with forms and transactional communication.",
    approachDe:
      "TanStack Start, Supabase und Resend für eine zweisprachige Website mit Formularen und Transaktionskommunikation.",
    impact:
      "Centralise l’information institutionnelle et rend le parcours d’inscription plus accessible en ligne.",
    impactEn:
      "Centralizes institutional information and makes the enrollment journey more accessible online.",
    impactDe:
      "Zentralisiert Institutionsinformationen und macht den Anmeldeprozess online zugänglicher.",
    proofs: [{ label: "Live", url: "https://tsimievouna.xyz", kind: "live" }],
    category: "institutional",
    stack: ["TanStack Start", "Supabase", "Resend"],
    liveUrl: "https://tsimievouna.xyz",
    repoUrl: null,
    accent: "lime",
    featured: false,
    sortOrder: 12,
    year: "2025",
  },
  {
    slug: "deutschcampus-sciences",
    repo: null,
    title: "DeutschCampus Sciences",
    tagline: "Portail d’orientation MINT pour études scientifiques en Allemagne.",
    taglineEn: "STEM orientation portal for scientific studies in Germany.",
    taglineDe: "MINT-Orientierungsportal für naturwissenschaftliche Studiengänge in Deutschland.",
    summary:
      "Portail d’information pour aider les candidats à explorer les parcours MINT et études en Allemagne.",
    summaryEn:
      "Information portal helping applicants explore STEM pathways and studies in Germany.",
    summaryDe:
      "Informationsportal, das Bewerbern hilft, MINT-Wege und Studienmöglichkeiten in Deutschland zu erkunden.",
    problem:
      "Les informations d’orientation pour étudier en Allemagne sont souvent dispersées et difficiles à comparer.",
    problemEn:
      "Orientation information for studying in Germany is often scattered and hard to compare.",
    problemDe:
      "Orientierungsinformationen zum Studium in Deutschland sind oft verstreut und schwer vergleichbar.",
    approach:
      "Frontend React avec Tailwind et déploiement Netlify Edge pour un accès rapide au contenu d’orientation.",
    approachEn:
      "React frontend with Tailwind and Netlify Edge deployment for fast access to orientation content.",
    approachDe:
      "React-Frontend mit Tailwind und Netlify-Edge-Deployment für schnellen Zugriff auf Orientierungsinhalte.",
    impact:
      "Rend les parcours et informations MINT plus lisibles pour les étudiants intéressés par l’Allemagne.",
    impactEn:
      "Makes STEM pathways and information more readable for students interested in Germany.",
    impactDe:
      "Macht MINT-Wege und Informationen für an Deutschland interessierte Studierende besser lesbar.",
    proofs: [{ label: "Live", url: "https://deutschcampus-sciences.netlify.app", kind: "live" }],
    category: "institutional",
    stack: ["React", "Netlify Edge", "Tailwind"],
    liveUrl: "https://deutschcampus-sciences.netlify.app",
    repoUrl: null,
    accent: "violet",
    featured: false,
    sortOrder: 13,
    year: "2025",
  },
  {
    slug: "kamfrifood",
    repo: null,
    title: "KamfriFood",
    tagline: "Application de commande alimentaire avec auth, catalogue et backend edge.",
    taglineEn: "Food ordering app with auth, catalog, and edge backend.",
    taglineDe: "Food-Bestell-App mit Auth, Katalog und Edge-Backend.",
    summary:
      "Application web de commande avec authentification, catalogue produit et persistance edge.",
    summaryEn:
      "Web ordering application with authentication, product catalog, and edge persistence.",
    summaryDe:
      "Web-Bestellanwendung mit Authentifizierung, Produktkatalog und Edge-Persistenz.",
    problem:
      "Proposer une commande simple et rapide sur web mobile avec gestion fiable des comptes et données.",
    problemEn:
      "Provide simple, fast mobile-web ordering with reliable account and data management.",
    problemDe:
      "Einfache, schnelle mobile Web-Bestellung mit zuverlässiger Konto- und Datenverwaltung ermöglichen.",
    approach:
      "Next.js 15, Better-Auth, Drizzle ORM et Turso/libSQL pour un backend typé et réactif.",
    approachEn:
      "Next.js 15, Better-Auth, Drizzle ORM, and Turso/libSQL for a typed, responsive backend.",
    approachDe:
      "Next.js 15, Better-Auth, Drizzle ORM und Turso/libSQL für ein typisiertes, reaktionsschnelles Backend.",
    impact:
      "Démontre une implémentation full-stack pragmatique: auth, données, et parcours commande sur stack moderne.",
    impactEn:
      "Demonstrates a pragmatic full-stack implementation: auth, data, and ordering flow on a modern stack.",
    impactDe:
      "Zeigt eine pragmatische Full-Stack-Umsetzung: Auth, Daten und Bestellablauf auf modernem Stack.",
    proofs: [{ label: "Live", url: "https://kamfrifood.raysnothing.workers.dev", kind: "live" }],
    category: "commerce",
    stack: ["Next.js 15", "Turso", "Drizzle", "Better-Auth"],
    liveUrl: "https://kamfrifood.raysnothing.workers.dev",
    repoUrl: null,
    accent: "cyan",
    featured: false,
    sortOrder: 14,
    year: "2025",
  },
  {
    slug: "portfolio-v2",
    repo: "portfolio-v2",
    title: "Portfolio V2",
    tagline:
      "Portfolio Next.js 16 orienté Software Engineering & Cybersecurity, avec sync GitHub, i18n et preuves techniques.",
    taglineEn:
      "Next.js 16 portfolio focused on Software Engineering & Cybersecurity, with GitHub sync, i18n, and technical evidence.",
    taglineDe:
      "Next.js-16-Portfolio mit Fokus auf Software Engineering & Cybersicherheit, GitHub-Sync, i18n und technischen Nachweisen.",
    summary:
      "Portfolio personnel conçu pour présenter des projets, des preuves techniques et une spécialisation Software Engineering & Cybersecurity.",
    summaryEn:
      "Personal portfolio designed to present projects, technical evidence, and a Software Engineering & Cybersecurity focus.",
    summaryDe:
      "Persönliches Portfolio zur Präsentation von Projekten, technischen Nachweisen und Fokus auf Software Engineering & Cybersicherheit.",
    problem:
      "Un portfolio générique ne montre pas suffisamment la qualité d’ingénierie, la sécurité ni les preuves concrètes attendues par des recruteurs techniques.",
    problemEn:
      "A generic portfolio does not sufficiently show engineering quality, security thinking, or concrete evidence expected by technical recruiters.",
    problemDe:
      "Ein generisches Portfolio zeigt oft nicht ausreichend Engineering-Qualität, Security-Denken und konkrete Nachweise für technische Recruiter.",
    approach:
      "Next.js 16 App Router, React 19, Tailwind v4, Motion, Three.js, Turso/Drizzle, sync GitHub, dictionnaires FR/EN/DE et sections orientées preuves.",
    approachEn:
      "Next.js 16 App Router, React 19, Tailwind v4, Motion, Three.js, Turso/Drizzle, GitHub sync, FR/EN/DE dictionaries, and evidence-oriented sections.",
    approachDe:
      "Next.js 16 App Router, React 19, Tailwind v4, Motion, Three.js, Turso/Drizzle, GitHub-Sync, FR/EN/DE-Wörterbücher und nachweisorientierte Sektionen.",
    impact:
      "Présente le profil de façon plus crédible et vérifiable, avec liens code/live, contexte projet et parcours de lecture adapté aux recruteurs.",
    impactEn:
      "Presents the profile more credibly and verifiably, with code/live links, project context, and a recruiter-friendly reading flow.",
    impactDe:
      "Stellt das Profil glaubwürdiger und überprüfbarer dar, mit Code/Live-Links, Projektkontext und recruiter-freundlicher Struktur.",
    proofs: [
      { label: "Live", url: "https://portfolio-v2-pi-pied.vercel.app", kind: "live" },
      { label: "GitHub", url: "https://github.com/raysnothing-sketch/portfolio-v2", kind: "repo" },
    ],
    category: "openSource",
    stack: ["Next.js 16", "React 19", "TypeScript", "Three.js", "Turso"],
    liveUrl: "https://portfolio-v2-pi-pied.vercel.app",
    repoUrl: "https://github.com/raysnothing-sketch/portfolio-v2",
    accent: "lime",
    featured: false,
    sortOrder: 15,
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
         proofs, category, stack, live_url, repo_url, accent, featured, hidden, sort_order, year, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)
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
  console.log(`Seed terminé — ${rows[0]?.total ?? 0} projets en base.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
