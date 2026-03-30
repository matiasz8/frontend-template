# Documentation Workflow

This boilerplate uses three document types to keep product, implementation, and architecture aligned.

## PRD

Product Requirements Documents define user outcomes, scope, journeys, metrics, and acceptance criteria.

Required sections:

- Problem
- Goals
- Non-goals
- Users and journeys
- Functional requirements
- Accessibility requirements
- AI behavior requirements when applicable
- Metrics
- Acceptance criteria

## TRD

Technical Requirements Documents define APIs, data contracts, integrations, operational constraints, security assumptions, and testing requirements.

Required sections:

- Overview
- Dependencies
- Data model
- API contracts
- Security and privacy
- Failure modes
- Observability
- Test strategy

## ARD

Architecture Record Documents capture durable technical decisions and why they were made.

Required sections:

- Status
- Context
- Decision
- Consequences
- Follow-up actions

## Minimum rule

Any feature that touches billing, auth, accessibility, or AI must have:

- one PRD
- one TRD
- one ARD if a durable architectural choice is introduced

## Naming convention

- PRD: `PRD-XXX-short-name.md`
- TRD: `TRD-XXX-short-name.md`
- ARD: `ARD-XXX-short-name.md`

Use incremental ids and short names that describe the decision clearly.

## Update workflow

1. Write or update PRD first (scope and user outcomes).
2. Write or update TRD second (contracts and constraints).
3. Register ARD only when the decision is architectural and long-lived.
4. Update roadmap/checklist status in `docs/00-roadmap/`.

## Lightweight templates

### PRD template

- Problem
- Goals
- Non-goals
- Users and journeys
- Functional requirements
- Accessibility requirements
- Metrics
- Acceptance criteria

### TRD template

- Overview
- Dependencies
- Data model
- API contracts
- Security and privacy
- Failure modes
- Observability
- Test strategy

### ARD template

- Status
- Context
- Decision
- Consequences
- Follow-up actions
