# ADR 0007: Commit and Publish Cadence

- Status: Accepted
- Date: 2026-03-18
- Owners: Backend maintainers

## Context

The plan requires stable, phase-based delivery with explicit commit and push discipline across separate backend/frontend repositories.

## Decision

1. Every stable phase in `sobat-sql-api` ends with conventional commit(s) aligned to bounded contexts.
2. Backend push cadence follows phase stability, not ad hoc batching with unrelated frontend work.
3. Backend and frontend publish/push flows remain independent, even when a feature spans both repos.
4. Commit ordering for backend task flow follows the roadmap sequence, starting from `chore(repo)` then `docs(adr)` before feature commits.
5. Release/publish documentation must keep command-level verification steps visible in repo docs/checklists.

## Consequences

1. Backend PRs should stay small and phase-scoped to maintain traceable decision history.
2. Cross-repo features require coordinated releases, but no forced mono-release branch.
3. Docs must be updated when cadence or release gates change, so operators can follow a deterministic publish workflow.
4. Any deviation from conventional commit or phase cadence requires explicit justification in PR notes and, if long-lived, a superseding ADR.
