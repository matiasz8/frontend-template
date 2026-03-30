# ARD-003 Accessibility Compliance Strategy

## Status

Accepted

## Scope

Define accessibility as a release baseline for critical journeys (auth, donations, dashboard, AI interactions).

## Context

Accessibility in donation and auth flows is not optional hardening; it is functional product quality.

## Decision

Treat WCAG 2.2 AA as a release baseline for core user journeys, especially authentication and financial transactions.

## Consequences

- Focus styling, keyboard support, contrast, labeling, and error prevention are implementation requirements from day one.
- QA must include automated and manual accessibility validation.

## Follow-up actions

- Add axe integration.
- Add a dedicated accessibility checklist to the PR template or CI later.

## Traceability

- Related roadmap: `../00-roadmap/phase-6-checklist.md`
- Related PRD: `../02-prd/PRD-001-donations-experience.md`
- Related PRD: `../02-prd/PRD-002-firebase-auth-experience.md`
