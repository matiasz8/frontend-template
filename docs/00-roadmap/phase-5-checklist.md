# Phase 5 Checklist - AI Provider Enablement

## Objectives

- Implement real OpenAI and Anthropic providers behind the abstraction layer.
- Add a server endpoint for controlled text generation.
- Add baseline safety controls: lightweight rate limiting and request validation.

## Progress

- [x] Implement OpenAI provider client
- [x] Implement Anthropic provider client
- [x] Add provider selection and credential checks
- [x] Add `/api/ai/generate` endpoint with validation
- [x] Add in-memory per-IP rate limiting for AI endpoint
- [x] Add AI playground page for manual testing
- [x] Keep lint and typecheck green after each update
