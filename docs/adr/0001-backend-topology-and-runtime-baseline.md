# ADR 0001: Backend Topology and Runtime Baseline

- Status: Accepted
- Date: 2026-03-18
- Owners: Backend maintainers

## Context

The project runs as two separate repositories (`sobat-sql-api` and `sobat-sql-web`) and must keep backend delivery independent. The current backend bootstrap already targets Node.js 24 with NestJS 11 and Prisma 6.

## Decision

1. Keep backend as a standalone repository at `sobat-sql-api`, not a monorepo package.
2. Keep backend stack baseline fixed to Node.js 24.x, NestJS 11.x, and Prisma 6.x for Task 2 and follow-up contract/schema tasks.
3. Keep backend deployability independent from frontend, with separate CI, release flow, and environment isolation.

## Consequences

1. Backend architecture and documentation may reference frontend contracts, but backend implementation remains in this repository only.
2. Any future stack upgrade requires a new ADR so Task 2 contracts are not silently reinterpreted.
3. Tooling, pipelines, and release checks remain backend-specific and cannot assume frontend repo co-location.
