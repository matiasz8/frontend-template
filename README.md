# Frontend Boilerplate

Reusable Next.js boilerplate for product teams that want a modern front-end base with:

- Firebase authentication foundation
- Stripe one-time donations foundation
- AI provider abstraction
- shadcn-style UI primitives
- product and architecture governance with phased PRD, TRD, and ARD documents

## Current implementation status

This repository now includes the first implementation slice:

- environment contract in .env.example
- server-side Stripe route skeletons
- Firebase client and admin setup helpers
- provider-agnostic AI service contract
- governance documents in docs/
- roadmap by phases in docs/00-roadmap/phases.md

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Firebase
- Stripe
- Zod

## Getting started

1. Use the project Node version.
2. Install dependencies.
3. Copy .env.example to .env.local.
4. Fill Firebase and Stripe keys.
5. Run the dev server.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Scripts

- pnpm dev
- pnpm build
- pnpm start
- pnpm lint
- pnpm typecheck

## Project areas

- src/pages: current marketing or legacy pages-router screens
- src/app/api: route handlers for server-side integrations
- src/components/ui: reusable primitives
- src/lib: shared services and domain utilities
- docs/00-roadmap: implementation phases and execution order
- docs/01-governance: governance rules for PRD/TRD/ARD
- docs/02-prd: Product Requirements Documents
- docs/03-trd: Technical Requirements Documents
- docs/04-ard: Architecture Record Documents

## Next implementation slices

- add auth context and Google sign-in UI
- add donation modal and checkout UI
- persist webhook events to Firestore
- add real OpenAI and Anthropic providers behind the abstraction
