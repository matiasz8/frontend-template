# ARD-003 Accessibility Compliance Strategy

## Status

Accepted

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
