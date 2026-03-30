# Where To Find What

Guia rapida para localizar documentacion segun lo que necesitas hacer.

## Si necesitas arrancar el proyecto

- `../README.md`: setup local y scripts
- `phases.md`: estado funcional por fase
- `../01-governance/governance-workflow.md`: como documentar cambios

## Si necesitas entender funcionalidades

- Auth: `../02-prd/PRD-002-firebase-auth-experience.md`
- Donations: `../02-prd/PRD-001-donations-experience.md`
- Base tecnica integrada: `../03-trd/TRD-001-billing-auth-foundation.md`

## Si necesitas entender decisiones de arquitectura

- UI strategy: `../04-ard/ARD-001-design-system-strategy.md`
- AI provider strategy: `../04-ard/ARD-002-ai-provider-abstraction.md`
- Accessibility baseline: `../04-ard/ARD-003-accessibility-compliance.md`

## Si necesitas calidad, testing o release

- `../../TESTING.md`: estrategia y patrones de pruebas
- `../../RELEASE.md`: checklist de salida a produccion
- `phase-6-checklist.md`: estado de hardening
- `../../.github/workflows/quality-gates.yml`: quality gates CI

## Si vas a agregar una feature nueva

1. Crear o actualizar PRD en `../02-prd/`.
2. Crear o actualizar TRD en `../03-trd/`.
3. Si hay decision estructural durable, registrar ARD en `../04-ard/`.
4. Actualizar `phases.md` o checklist de fase correspondiente.

## Regla de oro

Si tocas auth, pagos, accesibilidad o IA, no cierres el trabajo sin dejar documentados:

- requerimiento (PRD)
- contrato tecnico (TRD)
- decision arquitectonica cuando aplique (ARD)