# ADR 0004: Content Revisioning and Attempt Binding

- Status: Accepted
- Date: 2026-03-18
- Owners: Backend maintainers

## Context

Admin workflows need mutable drafts, but learner history must remain stable over time. Task 2 requires immutable published revisions and attempt binding.

## Decision

1. Draft/admin content and learner-visible published content are separate models.
2. Publishing creates a new immutable revision snapshot.
3. Learner attempts, exam attempts, project submissions, and progress snapshots must reference the published revision ID used at attempt start.
4. Later publishes must not mutate or backfill historical learner records.

## Consequences

1. Data model must include revision IDs on all attempt/progress entities that depend on content.
2. Read APIs for learner mode must resolve only published revisions.
3. Admin APIs may preview draft revisions, but draft IDs cannot leak to public learner endpoints.
4. Reporting and analytics must handle multiple historical revision IDs without rewriting past outcomes.
