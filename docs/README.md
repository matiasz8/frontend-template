# Documentation Hub

## Objetivo

Que cualquier persona del equipo pueda entender el producto, encontrar decisiones tecnicas rapido y empezar a contribuir sin perder tiempo.

## Que vas a lograr con esta carpeta

- ubicar rapido que documento leer para cada tarea
- entender el estado real del proyecto
- saber como proponer cambios de producto, tecnica o arquitectura
- mantener consistencia entre implementacion y documentacion

## Estructura

- `00-roadmap/`: estado del proyecto, fases, checklists y guias de navegacion
- `01-governance/`: reglas y flujo para crear/actualizar PRD, TRD, ARD
- `02-prd/`: decisiones de producto (que y para quien)
- `03-trd/`: decisiones tecnicas (como se implementa)
- `04-ard/`: decisiones de arquitectura de largo plazo

Cada carpeta tiene su propio indice:

- `02-prd/README.md`
- `03-trd/README.md`
- `04-ard/README.md`

## Ruta recomendada de lectura

1. `00-roadmap/where-to-find-what.md`
2. `00-roadmap/phases.md`
3. `01-governance/governance-workflow.md`
4. PRD/TRD/ARD del area que vas a tocar

## Rutas por perfil

### Si sos nuevo en el repo

1. `00-roadmap/where-to-find-what.md`
2. `00-roadmap/phases.md`
3. `../README.md`

### Si vas a tocar producto

1. `02-prd/`
2. `03-trd/`
3. `04-ard/`

### Si vas a tocar backend o integraciones

1. `03-trd/TRD-001-billing-auth-foundation.md`
2. `04-ard/ARD-002-ai-provider-abstraction.md`
3. `00-roadmap/phase-4-checklist.md`

### Si vas a preparar release

1. `../TESTING.md`
2. `../RELEASE.md`
3. `00-roadmap/phase-6-checklist.md`

## Convenciones

- cada cambio relevante debe dejar trazabilidad en PRD, TRD o ARD
- evitar documentos largos sin indice ni objetivo
- priorizar checklists cortos y accionables
- mantener estado actualizado (completed, in progress, pending)
