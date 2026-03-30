# Frontend Boilerplate

Plantilla reusable de Next.js para construir productos con:

- autenticacion con Firebase
- donaciones one-time con Stripe
- capa de abstraccion para proveedores de IA
- componentes UI reutilizables
- documentacion de producto, tecnica y arquitectura para trabajar en equipo

## Estado actual

El roadmap de 6 fases esta completado.

- auth flow listo (Google OAuth + rutas protegidas)
- donations flow listo (payment intent + confirmacion)
- webhooks con persistencia e idempotencia
- endpoint de IA con validacion y rate limit
- calidad base: lint, typecheck, test setup y quality gates

Ver estado detallado en `docs/00-roadmap/phases.md`.

## Quick Start

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Scripts

- `pnpm dev`: inicia desarrollo
- `pnpm build`: build de produccion
- `pnpm start`: sirve build de produccion
- `pnpm lint`: validacion ESLint
- `pnpm typecheck`: validacion TypeScript
- `pnpm test`: ejecucion de tests (Jest)

## Ruta de documentacion (empezar aqui)

1. `docs/README.md` (mapa general)
2. `docs/00-roadmap/where-to-find-what.md` (que leer segun tarea)
3. `docs/00-roadmap/phases.md` (estado de implementacion)
4. `docs/01-governance/governance-workflow.md` (reglas para cambios)

## Estructura del proyecto

- `src/pages`: vistas de pages router
- `src/app/api`: endpoints server-side
- `src/components`: componentes reutilizables
- `src/lib`: integraciones y logica de dominio
- `docs`: documentacion operativa para producto y desarrollo

## Documentos operativos

- `TESTING.md`: estrategia y patron de tests
- `RELEASE.md`: checklist de release
- `.github/workflows/quality-gates.yml`: quality gates CI
