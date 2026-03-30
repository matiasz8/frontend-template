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
