# ARD-002 AI Provider Abstraction

## Status

Accepted

## Scope

Define how AI capabilities are integrated without vendor lock-in and with safe local fallback behavior.

## Context

Future applications built from this template may need generative AI, but the right provider depends on latency, cost, language quality, privacy, and use case.

## Decision

Implement a provider-agnostic AI service contract with a mock provider as the default local fallback.

## Consequences

- Apps can switch providers through environment configuration.
- Core product flows do not depend on a single vendor.
- Local development remains possible without paid model access.

## Follow-up actions

- Add OpenAI and Anthropic providers when the first real use case lands.
- Add rate limiting and observability before production rollout.

## Traceability

- Related roadmap: `../00-roadmap/phase-5-checklist.md`
- Related TRD: `../03-trd/TRD-001-billing-auth-foundation.md`
