# GaZaRa - Portfolio v2

Personal portfolio focused on **Software Engineering & Cybersecurity**. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion, Three.js/R3F, and Turso/Drizzle.

Projects are synchronized from GitHub and enriched with editorial case-study/proof data from Turso.

## For recruiters (DE/EN)

- **Focus**: Software Engineering & Cybersecurity, full-stack TypeScript, product-quality frontend, verifiable technical evidence.
- **Highlights**: FR/EN/DE localization, GitHub sync, DB-backed project case studies (problem/approach/impact/proofs), accessibility-conscious UI, SEO metadata/sitemap/robots.
- **Live**: https://portfolio-v2-pi-pied.vercel.app

**Kurz (DE):** Dieses Portfolio zeigt praxisnahe Full-Stack-Entwicklung mit Next.js/TypeScript, mehrsprachiger UX (DE/EN/FR), GitHub-Synchronisierung und nachvollziehbaren Projektnachweisen mit Fokus auf Software Engineering & Cybersicherheit.

## Stack

| Area | Choice |
|---|---|
| Framework | Next.js 16.4 (App Router, Turbopack, cacheComponents) |
| UI | React 19, Tailwind CSS v4, Motion, lucide-react |
| 3D | three, @react-three/fiber, @react-three/drei |
| Data | Turso (libSQL) + Drizzle ORM |
| i18n | DE / EN / FR typed dictionaries |
| Validation | Zod |
| Deployment | Vercel |

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm db:push
pnpm db:seed
pnpm dev
```

Site: http://localhost:3000

## Environment variables

| Variable | Purpose |
|---|---|
| `TURSO_DATABASE_URL` | libSQL database URL |
| `TURSO_AUTH_TOKEN` | DB access token |
| `GITHUB_TOKEN` | Fine-grained read-only PAT (higher GitHub rate limit) |
| `GITHUB_USERNAME` | GitHub account whose public repos are synced |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (metadata, sitemap, robots) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact email displayed on site |

## Scripts

| Command | Effect |
|---|---|
| `pnpm dev` | Development server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm start` | Production server |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check |
| `pnpm db:push` | Apply Drizzle schema to Turso |
| `pnpm db:generate` | Generate SQL migrations |
| `pnpm db:studio` | Drizzle Studio |
| `pnpm db:seed` | Seed editorial projects/case studies |

## Architecture

```
src/
  app/[locale]/          localized routes, metadata, OG image
  components/            hero, proof, projects, system, contact, UI
  lib/
    i18n/                locale config + typed dictionaries
    github.ts            GitHub repo sync (cached)
    projects.ts          GitHub + Turso merge, localization
    db/schema.ts         projects + page_views schema
scripts/seed.ts          factual project/case-study seed
```

## Data model

- `projects`: can decorate a GitHub repo (`repo` set), be editorial (`repo = null`), or hide a repo (`hidden = 1`).
- Case-study fields: `summary/problem/approach/impact/proofs` with FR/EN/DE variants.
- `page_views`: global counter incremented by a Server Action.

## Cache

Uses Next.js `cacheComponents`. Data reads use `'use cache'` + `cacheLife("hours")` and tag `projects`. After DB content updates, invalidate with `revalidateTag("projects", "hours")`.
