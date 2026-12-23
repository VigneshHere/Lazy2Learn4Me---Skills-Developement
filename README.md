# Lazy2Learn4Me Academy

A warm, storybook-inspired interactive skill-learning platform for school students — guided by **Alya**, **Rayan**, and **Lazy Sir** in natural **Tanglish (60%) & English (40%)**.

## Phase 1 Scope

- **Home Page (`/`)**: Brand intro, hero showcase, character squad welcome (temporary placeholders), 6-skill preview, Class 01 spotlight, and non-persistent student entry section.
- **Skill Training Dashboard (`/skill-training`)**: Readiness summary, featured **Class 01 – Discover Your Skills** card, future class placeholders, and all six skill categories.
- **Class 01 Overview (`/skill-training/class-01`)**: Dynamic class route with full introduction, six skill areas, mentor note, and **Start Class** preview modal.
- **Reusable Foundation**: Strict TypeScript, modular SCSS design tokens (no Tailwind), Motion for React animations, React Router, Lucide React icons, responsive mobile/tablet/desktop layouts.
- **Backend & DB Foundation**: Cloudflare Pages Functions health endpoint (`functions/api/health.ts`) and draft D1 SQL schema (`migrations/0001_initial_schema.sql`).

> **Note:** Interactive drag-and-drop activities, character videos, student registration/guardian consent, live D1 integration, Google Apps Script email reports, and the teacher dashboard are intentionally deferred to future phases.

## Tech Stack (Free & Open-Source)

- React 19 + TypeScript (strict mode) + Vite
- SCSS Modules + Dart Sass (no Tailwind)
- Motion for React (`motion/react`)
- React Router (`react-router-dom`)
- Lucide React (`lucide-react`)
- Cloudflare Pages / Pages Functions / D1 (prepared for future hosting)

## Local Development

```bash
npm install
npm run dev
```

## Checks & Production Build

```bash
npm run typecheck   # Strict TS check for app, node config, and Pages Functions
npm run build       # Type-check + optimized static production bundle in dist/
npm run preview     # Preview built site locally
```

## Documentation

- [Architecture & Scalability Guide](docs/architecture.md)
- [Cloudflare D1 Schema Design (Draft)](docs/database-schema.md)
- [Official Character Assets Guide](docs/character-assets.md)
