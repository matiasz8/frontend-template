# TRD-001 Billing And Auth Foundation

## Status

Completed

## Scope

Define technical contracts, integration points, and operational constraints for auth, donations, webhooks, and system health.

## Overview

This boilerplate combines Firebase Authentication with Stripe one-time donations. App routes provide server-side orchestration and validation.

## Dependencies

- Firebase client SDK for sign-in.
- Firebase Admin SDK for server-side verification and persistence.
- Stripe server SDK for payment intents and webhooks.
- Zod for environment and request validation.

## Data model

Collections:

- users
- donations
- donation_events
- webhook_logs

Donation shape:

- id
- amount
- currency
- status
- donorType
- stripePaymentIntentId
- stripeEventId
- userId nullable
- createdAt
- updatedAt

## API contracts

POST /api/donations/create-payment-intent

- input: amount, currency, donorType, userId optional, note optional
- output: clientSecret, paymentIntentId

POST /api/donations/webhook

- input: Stripe raw webhook payload
- output: 200 when processed or already idempotently handled

GET /api/system/health

- output: service readiness snapshot for env wiring

## Security and privacy

- Secret keys remain server-side only.
- Webhook signature verification is mandatory.
- Donation amount is validated server-side.
- User association is optional and must not block anonymous donations.

## Failure modes

- Missing env values return descriptive server errors in development.
- Duplicate webhook delivery is idempotently ignored.
- Firestore persistence failures are logged with event context.

## Observability

- `/api/system/health` exposes readiness status for key integrations.
- Webhook processing records event logs for audit and troubleshooting.
- Validation errors return actionable messages for development diagnostics.

## Test strategy

- Unit tests for request validation.
- Integration tests for payment intent route and webhook route.
- Manual Stripe CLI verification in local development.

## Traceability

- PRD: `../02-prd/PRD-001-donations-experience.md`
- PRD: `../02-prd/PRD-002-firebase-auth-experience.md`
- ARD: `../04-ard/ARD-002-ai-provider-abstraction.md`
- ARD: `../04-ard/ARD-003-accessibility-compliance.md`
