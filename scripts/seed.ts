/**
 * Seed de la base Turso : habillage des dÃ©pÃ´ts GitHub + projets manuels.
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
      "Plateforme web de production marketing assistÃ©e par IA : scripts, UGC, vidÃ©o cinÃ©matique et workflows Product-to-Ad.",
    taglineEn:
      "AI-assisted marketing production web platform: scripts, UGC, cinematic video, and Product-to-Ad workflows.",
    taglineDe:
      "KI-gestÃ¼tzte Webplattform fÃ¼r Marketingproduktion: Skripte, UGC, cinematische Videos und Product-to-Ad-Workflows.",
    summary:
      "Application web privÃ©e pour un crÃ©ateur/marketeur: elle centralise la production UGC, le studio vidÃ©o, les assets crÃ©atifs, la gestion client/projet et le suivi business.",
    summaryEn:
      "Private web application for a creator/marketer: it centralizes UGC production, video studio, creative assets, client/project management, and business tracking.",
    summaryDe:
      "Private Webanwendung fÃ¼r Creator/Marketer: Sie bÃ¼ndelt UGC-Produktion, Videostudio, Creative Assets, Kunden-/Projektmanagement und Business-Tracking.",
    problem:
      "La production de contenu marketing multi-format demande souvent plusieurs outils sÃ©parÃ©s, ce qui ralentit lâ€™exÃ©cution et rend le suivi difficile.",
    problemEn:
      "Multi-format marketing content production often requires separate tools, slowing execution and making tracking difficult.",
    problemDe:
      "Die Produktion von Multi-Format-Marketinginhalten erfordert oft getrennte Tools, was die Umsetzung verlangsamt und das Tracking erschwert.",
    approach:
      "Next.js/TypeScript avec modules mÃ©tier intÃ©grÃ©s, validation Zod, sessions HMAC-SHA256, rate limiting, contrÃ´le magic bytes, Turso/Drizzle, R2, Remotion 9:16 et intÃ©grations IA (HeyGen, ElevenLabs, OpenAI TTS, Runway, MuseTalk).",
    approachEn:
      "Next.js/TypeScript with integrated business modules, Zod validation, HMAC-SHA256 sessions, rate limiting, magic-byte checks, Turso/Drizzle, R2, Remotion 9:16, and AI integrations (HeyGen, ElevenLabs, OpenAI TTS, Runway, MuseTalk).",
    approachDe:
      "Next.js/TypeScript mit integrierten Business-Modulen, Zod-Validierung, HMAC-SHA256-Sessions, Rate Limiting, Magic-Byte-PrÃ¼fungen, Turso/Drizzle, R2, Remotion 9:16 und KI-Integrationen (HeyGen, ElevenLabs, OpenAI TTS, Runway, MuseTalk).",
    impact:
      "Un flux de production unifiÃ©, de lâ€™analyse produit au packaging des livrables, avec des contrÃ´les de sÃ©curitÃ© cÃ´tÃ© serveur sur les entrÃ©es et uploads.",
    impactEn:
      "A unified production flow from product analysis to deliverable packaging, with server-side security controls on inputs and uploads.",
    impactDe:
      "Ein vereinheitlichter Produktionsfluss von der Produktanalyse bis zum Packaging der Deliverables, mit serverseitigen Sicherheitskontrollen fÃ¼r Eingaben und Uploads.",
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
    slug: "raylab",
    repo: "raylab",
    title: "RayLab Platform",
    tagline:
      "Plateforme dâ€™apprentissage cybersÃ©curitÃ© et informatique : parcours, labs, quiz, projets, CV ATS et dashboard.",
    taglineEn:
      "Cybersecurity and CS learning platform: paths, labs, quizzes, projects, ATS CV builder, and dashboard.",
    taglineDe:
      "Lernplattform fÃ¼r Cybersicherheit und Informatik: Lernpfade, Labs, Quiz, Projekte, ATS-CV und Dashboard.",
    summary:
      "Plateforme Ã©ducative Next.js/Turso couvrant apprentissage, pratique, projets, carriÃ¨re et suivi de progression en modes personnel/public.",
    summaryEn:
      "Educational Next.js/Turso platform covering learning, practice, projects, career, and progress tracking in personal/public modes.",
    summaryDe:
      "Next.js/Turso-Lernplattform fÃ¼r Lernen, Praxis, Projekte, Karriere und Fortschritts-Tracking im persÃ¶nlichen/Ã¶ffentlichen Modus.",
    problem:
      "Les apprenants ont besoin dâ€™un environnement structurÃ© qui relie thÃ©orie, pratique technique et prÃ©paration carriÃ¨re sans multiplier les outils.",
    problemEn:
      "Learners need a structured environment that connects theory, technical practice, and career preparation without multiplying tools.",
    problemDe:
      "Lernende brauchen eine strukturierte Umgebung, die Theorie, technische Praxis und Karrierevorbereitung verbindet, ohne viele Tools zu benÃ¶tigen.",
    approach:
      "Next.js 15/React 19 avec Turso/libSQL, parcours modulaires, lecteur de leÃ§ons, exercices interactifs, quiz Ã©valuÃ©s cÃ´tÃ© serveur, hub projets, gÃ©nÃ©rateur CV ATS (FR/UE/DE), certifications, dashboard et tiroir labo IA.",
    approachEn:
      "Next.js 15/React 19 with Turso/libSQL, modular paths, lesson reader, interactive exercises, server-evaluated quizzes, project hub, ATS CV generator (FR/EU/DE), certifications, dashboard, and AI lab drawer.",
    approachDe:
      "Next.js 15/React 19 mit Turso/libSQL, modularen Pfaden, Lektions-Reader, interaktiven Ãœbungen, serverseitig ausgewerteten Quiz, Projekt-Hub, ATS-CV-Generator (FR/EU/DE), Zertifizierungen, Dashboard und KI-Lab-Drawer.",
    impact:
      "Offre un parcours complet et traÃ§able, de lâ€™apprentissage aux livrables carriÃ¨re, avec une base technique moderne et extensible.",
    impactEn:
      "Provides a complete, trackable journey from learning to career deliverables on a modern, extensible technical base.",
    impactDe:
      "Bietet einen vollstÃ¤ndigen, nachvollziehbaren Weg vom Lernen bis zu Karriere-Deliverables auf moderner, erweiterbarer technischer Basis.",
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
      "E-commerce 3D multilingue avec Three.js, parcours dâ€™achat et intÃ©gration paiement Mobile Money.",
    taglineEn:
      "Multilingual 3D e-commerce with Three.js, purchase flow, and Mobile Money payment integration.",
    taglineDe:
      "Mehrsprachiger 3D-E-Commerce mit Three.js, Kaufprozess und Mobile-Money-Zahlungsintegration.",
    summary:
      "Projet e-commerce expÃ©rimental combinant interface 3D, contenu multilingue et logique de commande.",
    summaryEn:
      "Experimental e-commerce project combining a 3D interface, multilingual content, and ordering logic.",
    summaryDe:
      "Experimentelles E-Commerce-Projekt mit 3D-Interface, mehrsprachigen Inhalten und Bestelllogik.",
    problem:
      "PrÃ©senter un catalogue produit de faÃ§on engageante tout en gardant un parcours dâ€™achat comprÃ©hensible.",
    problemEn:
      "Present a product catalog in an engaging way while keeping the purchase flow understandable.",
    problemDe:
      "Einen Produktkatalog ansprechend prÃ¤sentieren und gleichzeitig den Kaufprozess verstÃ¤ndlich halten.",
    approach:
      "Next.js 15, scÃ¨nes Three.js, Drizzle ORM et intÃ©gration de paiement adaptÃ©e au contexte Mobile Money.",
    approachEn:
      "Next.js 15, Three.js scenes, Drizzle ORM, and payment integration adapted to a Mobile Money context.",
    approachDe:
      "Next.js 15, Three.js-Szenen, Drizzle ORM und an den Mobile-Money-Kontext angepasste Zahlungsintegration.",
    impact:
      "DÃ©montre la capacitÃ© Ã  livrer une expÃ©rience produit immersive avec des contraintes mÃ©tier concrÃ¨tes.",
    impactEn:
      "Demonstrates the ability to deliver an immersive product experience under real business constraints.",
    impactDe:
      "Zeigt die FÃ¤higkeit, ein immersives Produkterlebnis unter realen GeschÃ¤ftsanforderungen umzusetzen.",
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
    tagline: "Blog technique MDX orientÃ© SEO et publication statique edge.",
    taglineEn: "Technical MDX blog focused on SEO and edge static publishing.",
    taglineDe: "Technischer MDX-Blog mit Fokus auf SEO und statisches Edge-Publishing.",
    summary:
      "Espace de publication technique pour articles structurÃ©s, avec rendu rapide et mÃ©tadonnÃ©es SEO.",
    summaryEn:
      "Technical publishing space for structured articles, with fast rendering and SEO metadata.",
    summaryDe:
      "Technischer Publikationsbereich fÃ¼r strukturierte Artikel mit schnellem Rendering und SEO-Metadaten.",
    problem:
      "Publier du contenu technique de faÃ§on claire, maintenable et bien rÃ©fÃ©rencÃ©e.",
    problemEn: "Publish technical content clearly, maintainably, and with good search visibility.",
    problemDe: "Technische Inhalte klar, wartbar und mit guter Sichtbarkeit verÃ¶ffentlichen.",
    approach:
      "Next.js avec MDX, rendu statique/edge et structure de contenu orientÃ©e SEO.",
    approachEn: "Next.js with MDX, static/edge rendering, and SEO-oriented content structure.",
    approachDe: "Next.js mit MDX, statischem/Edge-Rendering und SEO-orientierter Inhaltsstruktur.",
    impact:
      "Support de publication lÃ©ger pour partager des connaissances techniques et documenter des sujets produits.",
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
      "Site institutionnel bilingue FR/EN avec parcours dâ€™inscription et emails transactionnels.",
    taglineEn:
      "Bilingual FR/EN institutional website with enrollment flow and transactional emails.",
    taglineDe:
      "Zweisprachige FR/EN-Institutionswebsite mit Anmeldeprozess und Transaktions-E-Mails.",
    summary:
      "Site web institutionnel pour prÃ©senter lâ€™Ã©tablissement et faciliter les demandes dâ€™inscription.",
    summaryEn:
      "Institutional website to present the organization and facilitate enrollment requests.",
    summaryDe:
      "Institutionswebsite zur PrÃ¤sentation der Einrichtung und Vereinfachung von Anfragen zur Anmeldung.",
    problem:
      "Lâ€™Ã©tablissement avait besoin dâ€™une prÃ©sence web claire pour informer les familles et structurer les inscriptions.",
    problemEn:
      "The institution needed a clear web presence to inform families and structure enrollments.",
    problemDe:
      "Die Einrichtung benÃ¶tigte eine klare WebprÃ¤senz, um Familien zu informieren und Anmeldungen zu strukturieren.",
    approach:
      "TanStack Start, Supabase et Resend pour un site bilingue avec formulaires et communication transactionnelle.",
    approachEn:
      "TanStack Start, Supabase, and Resend for a bilingual site with forms and transactional communication.",
    approachDe:
      "TanStack Start, Supabase und Resend fÃ¼r eine zweisprachige Website mit Formularen und Transaktionskommunikation.",
    impact:
      "Centralise lâ€™information institutionnelle et rend le parcours dâ€™inscription plus accessible en ligne.",
    impactEn:
      "Centralizes institutional information and makes the enrollment journey more accessible online.",
    impactDe:
      "Zentralisiert Institutionsinformationen und macht den Anmeldeprozess online zugÃ¤nglicher.",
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
    tagline: "Portail dâ€™orientation MINT pour Ã©tudes scientifiques en Allemagne.",
    taglineEn: "STEM orientation portal for scientific studies in Germany.",
    taglineDe: "MINT-Orientierungsportal fÃ¼r naturwissenschaftliche StudiengÃ¤nge in Deutschland.",
    summary:
      "Portail dâ€™information pour aider les candidats Ã  explorer les parcours MINT et Ã©tudes en Allemagne.",
    summaryEn:
      "Information portal helping applicants explore STEM pathways and studies in Germany.",
    summaryDe:
      "Informationsportal, das Bewerbern hilft, MINT-Wege und StudienmÃ¶glichkeiten in Deutschland zu erkunden.",
    problem:
      "Les informations dâ€™orientation pour Ã©tudier en Allemagne sont souvent dispersÃ©es et difficiles Ã  comparer.",
    problemEn:
      "Orientation information for studying in Germany is often scattered and hard to compare.",
    problemDe:
      "Orientierungsinformationen zum Studium in Deutschland sind oft verstreut und schwer vergleichbar.",
    approach:
      "Frontend React avec Tailwind et dÃ©ploiement Netlify Edge pour un accÃ¨s rapide au contenu dâ€™orientation.",
    approachEn:
      "React frontend with Tailwind and Netlify Edge deployment for fast access to orientation content.",
    approachDe:
      "React-Frontend mit Tailwind und Netlify-Edge-Deployment fÃ¼r schnellen Zugriff auf Orientierungsinhalte.",
    impact:
      "Rend les parcours et informations MINT plus lisibles pour les Ã©tudiants intÃ©ressÃ©s par lâ€™Allemagne.",
    impactEn:
      "Makes STEM pathways and information more readable for students interested in Germany.",
    impactDe:
      "Macht MINT-Wege und Informationen fÃ¼r an Deutschland interessierte Studierende besser lesbar.",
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
      "Proposer une commande simple et rapide sur web mobile avec gestion fiable des comptes et donnÃ©es.",
    problemEn:
      "Provide simple, fast mobile-web ordering with reliable account and data management.",
    problemDe:
      "Einfache, schnelle mobile Web-Bestellung mit zuverlÃ¤ssiger Konto- und Datenverwaltung ermÃ¶glichen.",
    approach:
      "Next.js 15, Better-Auth, Drizzle ORM et Turso/libSQL pour un backend typÃ© et rÃ©actif.",
    approachEn:
      "Next.js 15, Better-Auth, Drizzle ORM, and Turso/libSQL for a typed, responsive backend.",
    approachDe:
      "Next.js 15, Better-Auth, Drizzle ORM und Turso/libSQL fÃ¼r ein typisiertes, reaktionsschnelles Backend.",
    impact:
      "DÃ©montre une implÃ©mentation full-stack pragmatique: auth, donnÃ©es, et parcours commande sur stack moderne.",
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
      "Portfolio Next.js 16 orientÃ© Software Engineering & Cybersecurity, avec sync GitHub, i18n et preuves techniques.",
    taglineEn:
      "Next.js 16 portfolio focused on Software Engineering & Cybersecurity, with GitHub sync, i18n, and technical evidence.",
    taglineDe:
      "Next.js-16-Portfolio mit Fokus auf Software Engineering & Cybersicherheit, GitHub-Sync, i18n und technischen Nachweisen.",
    summary:
      "Portfolio personnel conÃ§u pour prÃ©senter des projets, des preuves techniques et une spÃ©cialisation Software Engineering & Cybersecurity.",
    summaryEn:
      "Personal portfolio designed to present projects, technical evidence, and a Software Engineering & Cybersecurity focus.",
    summaryDe:
      "PersÃ¶nliches Portfolio zur PrÃ¤sentation von Projekten, technischen Nachweisen und Fokus auf Software Engineering & Cybersicherheit.",
    problem:
      "Un portfolio gÃ©nÃ©rique ne montre pas suffisamment la qualitÃ© dâ€™ingÃ©nierie, la sÃ©curitÃ© ni les preuves concrÃ¨tes attendues par des recruteurs techniques.",
    problemEn:
      "A generic portfolio does not sufficiently show engineering quality, security thinking, or concrete evidence expected by technical recruiters.",
    problemDe:
      "Ein generisches Portfolio zeigt oft nicht ausreichend Engineering-QualitÃ¤t, Security-Denken und konkrete Nachweise fÃ¼r technische Recruiter.",
    approach:
      "Next.js 16 App Router, React 19, Tailwind v4, Motion, Three.js, Turso/Drizzle, sync GitHub, dictionnaires FR/EN/DE et sections orientÃ©es preuves.",
    approachEn:
      "Next.js 16 App Router, React 19, Tailwind v4, Motion, Three.js, Turso/Drizzle, GitHub sync, FR/EN/DE dictionaries, and evidence-oriented sections.",
    approachDe:
      "Next.js 16 App Router, React 19, Tailwind v4, Motion, Three.js, Turso/Drizzle, GitHub-Sync, FR/EN/DE-WÃ¶rterbÃ¼cher und nachweisorientierte Sektionen.",
    impact:
      "PrÃ©sente le profil de faÃ§on plus crÃ©dible et vÃ©rifiable, avec liens code/live, contexte projet et parcours de lecture adaptÃ© aux recruteurs.",
    impactEn:
      "Presents the profile more credibly and verifiably, with code/live links, project context, and a recruiter-friendly reading flow.",
    impactDe:
      "Stellt das Profil glaubwÃ¼rdiger und Ã¼berprÃ¼fbarer dar, mit Code/Live-Links, Projektkontext und recruiter-freundlicher Struktur.",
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
  console.log(`Seed terminÃ© â€” ${rows[0]?.total ?? 0} projets en base.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

