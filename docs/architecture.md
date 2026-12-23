# Lazy2Learn4Me Academy — Architecture Guide

## Overview

Lazy2Learn4Me Academy is a free, open-source, storybook-inspired educational web platform built with **React + TypeScript + Vite + SCSS + Motion for React + React Router + Lucide React**.

Phase 1 delivers the frontend foundation, reusable design system, three core views (**Home**, **Skill Training**, **Class 01 – Discover Your Skills**), a Cloudflare Pages Functions health endpoint, and draft database documentation.

## Folder Structure & Refinements

```text
src/
├── main.tsx                # Vite React entry point
├── app/                    # App shell, MotionConfig, RouterProvider, 404 page
├── components/
│   ├── layout/             # Header, Navigation, Footer, PageShell, Section, ScrollToTop
│   ├── characters/         # CharacterPlaceholder, CharacterCast
│   └── ui/                 # Button, Card, Badge, ProgressIndicator, SectionHeading, Modal, SkillIcon
├── features/
│   ├── home/               # Hero, Welcome cast, 6-skills teaser, Class 01 spotlight
│   ├── student-profile/    # Phase 1 non-persisted entry teaser card
│   ├── skill-training/     # Dashboard, SkillCategoryCard, ClassCard
│   ├── class-session/      # Dynamic :classSlug overview + StartClassModal
│   ├── activities/         # Reserved placeholder barrel for Phase 2+
│   └── progress/           # ProgressSummary preview widget
├── data/                   # Typed registries (characters, skills, classes, navigation)
├── hooks/                  # useDocumentTitle, useScrollPosition
├── lib/                    # Shared lightweight helpers (cx)
├── styles/                 # Design tokens, mixins, typography, reset, animations
└── types/                  # Strict TypeScript interfaces
public/
├── _redirects              # Cloudflare Pages SPA fallback rule
├── characters/             # Drop-in directory for official character images
├── backgrounds/            # Reserved for future storybook backdrops
└── audio/                  # Reserved for future voice/sound effects
functions/api/health.ts     # GET /api/health Cloudflare Pages Function
migrations/0001_initial_schema.sql  # Draft D1 SQL migration (not executed yet)
docs/                       # Architecture, database schema & character asset guides
```

### Refinements Made to the Suggested Structure
1. **`src/main.tsx` at root of `src/`** — follows standard Vite convention while delegating routing and providers to `src/app/`.
2. **SCSS Modules (`*.module.scss`) + global partials (`src/styles/`)** — prevents style leaks across features while keeping all design tokens centralized.
3. **Separate `tsconfig.functions.json`** — validates `functions/` with `@cloudflare/workers-types` independently from browser DOM types.
4. **`public/_redirects`** — prepares clean SPA routing for future free Cloudflare Pages hosting.

## How to Add a Future Class (Zero Redesign)

1. Open `src/data/classes.ts`.
2. Add a new `AcademyClass` entry (or change an existing placeholder from `status: 'coming-soon'` to `'available'`).
3. Map its `skillIds` to keys in `src/data/skills.ts`.
4. The **Skill Training** dashboard and dynamic route `/skill-training/:classSlug` render the new class automatically.

## Future Free Backend & Reporting Flow (Not Active in Phase 1)

- **Hosting:** Cloudflare Pages (static `dist/` build).
- **API:** Cloudflare Pages Functions under `functions/api/*` (Phase 1 ships `/api/health`).
- **Database:** Cloudflare D1 using schema drafted in `migrations/0001_initial_schema.sql`.
- **Teacher Email Reports:** Secure server-side dispatch from Pages Functions to a Google Apps Script `MailApp` webhook targeting `<teacher-report-inbox>` (using secret tokens in Cloudflare env vars — never exposed in client code).

## Phase 1 Non-Goals (Deferred)

- Drag-and-drop interactive activities
- Character demonstration videos
- Student registration & guardian consent
- Activity answer collection & assessment reports
- Live D1 database integration
- Google Apps Script email notifications
- Teacher dashboard
