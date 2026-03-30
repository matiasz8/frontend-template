# PRD-002 Firebase Auth Experience

## Status

Completed

## Scope

Define the baseline authentication experience using Firebase Google OAuth, session state handling, and protected route behavior.

## Problem

Applications built from this boilerplate need a reliable authentication baseline that supports fast onboarding and secure access control without introducing backend lock-in for every product.

## Goals

- Provide Google OAuth sign-in with Firebase Authentication.
- Support clear session states: loading, authenticated, anonymous, and disabled-by-config.
- Enable route-level protection for pages requiring authenticated access.
- Keep the auth UX accessible and mobile-first.

## Non-goals

- Multi-provider auth in v1.
- Password-based auth in v1.
- Full profile management UI in v1.

## Users and primary journeys

- Anonymous user: signs in with Google and reaches authenticated state.
- Authenticated user: signs out and returns to anonymous state.
- Anonymous user: tries a protected route and gets redirected with continuation path.

## Functional requirements

- Auth context is globally available in pages-router views.
- Session state updates reactively from Firebase auth events.
- Protected route wrapper redirects unauthenticated users.
- Missing Firebase client config is shown as a non-crashing disabled state.

## Accessibility requirements

- Auth action controls are keyboard-operable.
- Auth status feedback is visible and perceivable.
- Error messages are text-based and understandable without color alone.

## Metrics

- Sign-in start rate.
- Sign-in completion rate.
- Sign-out success rate.
- Protected route redirect frequency.

## Acceptance criteria

- No page crashes when Firebase client env vars are missing.
- Sign-in and sign-out actions update UI state in real time.
- Protected route guard prevents anonymous access.

## Traceability

- TRD: `../03-trd/TRD-001-billing-auth-foundation.md`
- ARD: `../04-ard/ARD-003-accessibility-compliance.md`
