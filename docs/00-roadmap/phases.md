# Boilerplate Phases

This roadmap defines implementation order for the reusable boilerplate.

## Status Snapshot

| Phase | Name | Status |
| --- | --- | --- |
| 1 | Foundation and Governance | completed |
| 2 | Authentication Experience | completed |
| 3 | Donations Experience | completed |
| 4 | Webhook Persistence and Reconciliation | completed |
| 5 | AI Provider Enablement | completed |
| 6 | Quality and Compliance Hardening | completed |

## Phase 1 - Foundation and Governance

Status: completed

Scope:

- Normalize repository baseline and structure
- Organize docs and decision records
- Establish environment contracts and service health checks
- Keep validation green (`lint`, `typecheck`)

Deliverables:

- Structured docs tree by document type
- PRD/TRD/ARD baseline documents in their folders
- Visibility endpoint for service readiness

## Phase 2 - Authentication Experience

Status: completed

Scope:

- Firebase Google OAuth end-to-end flow
- Client auth context and route protection strategy
- Session-aware UI states and logout flow

## Phase 3 - Donations Experience

Status: completed

Scope:

- Donation UI (preset + custom amount)
- Client payment flow using Stripe
- Error handling and UX safeguards for payment operations

## Phase 4 - Webhook Persistence and Reconciliation

Status: completed

Scope:

- Persist Stripe webhook events into Firestore
- Idempotency and replay-safe processing
- Donation history records for authenticated users

## Phase 5 - AI Provider Enablement

Status: completed

Scope:

- Plug real providers into abstraction layer
- Feature-level safety and fallback behavior
- Observability and rate limiting strategy

## Phase 6 - Quality and Compliance Hardening

Status: completed

Scope:

- Automated test coverage for auth, donations, and webhook logic
- Accessibility checks for WCAG 2.2 AA critical journeys
- CI quality gates and release readiness checklist
