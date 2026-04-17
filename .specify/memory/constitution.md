<!--
## Sync Impact Report
- Version change: 0.0.0 → 1.0.0
- Modified principles: N/A (initial ratification)
- Added sections: Core Principles (5), Technology Constraints, Development Workflow, Governance
- Removed sections: None
- Templates requiring updates:
  - `.specify/templates/plan-template.md` ✅ aligned (no changes needed)
  - `.specify/templates/spec-template.md` ✅ aligned (no changes needed)
  - `.specify/templates/tasks-template.md` ✅ aligned (no changes needed)
- Follow-up TODOs: None
-->

# Vibernews Time Machine Constitution

## Core Principles

### I. Minimal Dependencies

All technology choices MUST favour small dependency footprints and
minimal build complexity. This is a static website; every added
dependency MUST justify its weight. Prefer native browser APIs and
vanilla solutions over heavyweight frameworks. If a library is
included it MUST be modern, actively maintained, and well-documented.

### II. localStorage Persistence

Data persistence MUST use the browser localStorage API. No external
databases, no server-side storage. All user data lives client-side.
Storage operations MUST be wrapped behind a thin service interface so
the persistence mechanism can be swapped in future without touching
consuming code.

### III. Type-Safe API Contracts

API contracts between frontend and backend (or between any modules
that communicate across a boundary) MUST be type-safe. Shared
interfaces MUST be defined in a single source of truth and consumed
by both sides. Duplicated type definitions across boundaries are
prohibited. TypeScript interfaces or equivalent MUST be used.

### IV. Graceful Failure Handling

The application MUST handle API failures and network errors
gracefully. Every data-fetching UI MUST implement:

- Skeleton loading states while data is in flight
- Clear, user-friendly error messages when requests fail
- Retry or fallback behaviour where appropriate

Silent failures are prohibited. Users MUST always know the current
state of the application.

### V. Working Software First

Prioritise working, shippable software over architectural purity.
Choose the simplest implementation that satisfies requirements.
Premature abstraction, speculative generalisation, and gold-plating
are prohibited. Refactor only when complexity is proven to cause
real problems. Ship early, iterate often.

## Technology Constraints

- **Platform**: Static website (no server-side rendering required)
- **Persistence**: Browser localStorage only
- **Dependencies**: Minimal; every dependency MUST be justified
- **Tooling**: Modern, well-documented tools that enable fast
  development velocity
- **Type Safety**: TypeScript or equivalent for all shared contracts
- **Browser Support**: Modern evergreen browsers

## Development Workflow

- Features are developed incrementally, one user story at a time
- Each user story MUST be independently testable and deliverable
- Code MUST compile and run before being committed
- Skeleton loading states MUST be implemented alongside any data
  fetch, not deferred to a later task
- Error states MUST be implemented alongside happy paths, not
  deferred to a later task

## Governance

This constitution is the highest-authority document for the
Vibernews Time Machine project. All implementation decisions,
code reviews, and architectural choices MUST comply with these
principles.

Amendments require:

1. A documented rationale for the change
2. Approval from the project owner
3. A migration plan if existing code is affected
4. An updated version number following semver

**Version**: 1.0.0 | **Ratified**: 2026-04-17 | **Last Amended**: 2026-04-17
