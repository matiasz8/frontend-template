# PRD-001 Donations Experience

## Problem

Applications built from this template need a donation flow that works for anonymous and authenticated users without adding backend fragmentation or weak payment validation.

## Goals

- Support one-time donations with Stripe.
- Allow anonymous donations with an optional upgrade path to authenticated history.
- Keep the flow mobile-first but equally usable on desktop.
- Meet WCAG 2.2 AA for core donation flows.

## Non-goals

- Recurring subscriptions in v1.
- Tax handling across jurisdictions in v1.
- Marketplace or multi-vendor splits in v1.

## Primary journeys

1. Anonymous visitor chooses a preset amount and completes payment.
2. Signed-in user donates and later sees donation history.
3. User enters a custom amount and receives validation before payment intent creation.

## Functional requirements

- Preset donation amounts plus custom amount.
- Minimum and maximum donation validation.
- Server-side payment intent creation.
- Webhook-based persistence as the source of truth.
- Optional donation metadata: note, email opt-in, authenticated user id.

## Accessibility requirements

- Keyboard-complete flow.
- Visible focus and non-obscured focus targets.
- Target size at least 24 by 24 CSS pixels.
- Error prevention for financial submission.

## Metrics

- Checkout start rate.
- Checkout completion rate.
- Custom amount usage.
- Donation failure rate.

## Acceptance criteria

- Payment intent is never created directly from the client.
- Invalid donation amounts are rejected before Stripe receives the request.
- Successful payments can be reconciled from webhook events.
