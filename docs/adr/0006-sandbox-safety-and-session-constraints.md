# ADR 0006: Sandbox Safety and Session Constraints

- Status: Accepted
- Date: 2026-03-18
- Owners: Backend maintainers

## Context

The SQL sandbox is part of the learner loop from day one, so safety constraints and deterministic session behavior must be frozen before implementation.

## Decision

1. Seeded baseline dataset tables are read-only for learners.
2. Learner mutations are allowed only inside session-owned temporary objects.
3. Allowed mutation scope is limited to session objects via `CREATE TEMP TABLE`, then `INSERT`, `UPDATE`, `DELETE` on those session-owned objects only.
4. Statement allowlist is fixed to `SELECT`, `WITH`, read-only `EXPLAIN`, `CREATE TEMP TABLE`, plus `INSERT`/`UPDATE`/`DELETE` on session-owned objects only.
5. Query execution timeout is `5s` per statement.
6. Query/result row cap is `200` rows.
7. Concurrent sandbox session cap is `3` per learner.
8. Each sandbox session uses one active DB connection.
9. Session reset is deterministic and returns workspace to initial baseline-plus-empty-session state.

## Consequences

1. SQL validation layer must block permanent DDL/DCL and baseline table mutations.
2. Sandbox orchestration must track session ownership and object scope before allowing writes.
3. Execution service must enforce timeout and row cap server-side, never relying on frontend-only checks.
4. Connection/session management must reject session creation beyond the per-learner cap.
5. API responses and audit logs must expose explicit failure reasons for disallowed statements, timeout, and caps.
