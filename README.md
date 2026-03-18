# sobat-sql-api

Backend bootstrap for the Sobat SQL learning platform. This repository is a standalone `NestJS 11 + Prisma` service managed with `pnpm`.

## Architecture decision records

Backend Task 2 decision freeze documents live in `docs/adr/`.

- Index: `docs/adr/README.md`
- Scope: topology, env policy, restore model, revisioning, grading, sandbox constraints, and publish cadence

## Requirements

- Node.js `24.x`
- Corepack enabled (`corepack enable`)
- PostgreSQL available for later Prisma migration work

## Bootstrap

```bash
corepack enable
corepack pnpm install
cp .env.example .env
corepack pnpm prisma:generate
```

## Required environment variables

Runtime config is loaded from `process.env` only and validated on startup.

| Key            | Required | Description                              |
| -------------- | -------- | ---------------------------------------- |
| `NODE_ENV`     | no       | Runtime mode. Defaults to `development`. |
| `PORT`         | no       | HTTP port. Defaults to `3000`.           |
| `DATABASE_URL` | yes      | Prisma PostgreSQL connection string.     |

## Local Prisma migration workflow

Use an env-driven `DATABASE_URL` when running migrations locally. The example below uses the current shell user and a temporary local database over the default Postgres socket, so no guessed credentials need to be written into repo files.

```bash
createdb -U "$USER" sobat_sql_api_local
DATABASE_URL="postgresql://${USER}@localhost:5432/sobat_sql_api_local?schema=public&host=/tmp" corepack pnpm db:migrate
```

The first real migration artifact for the current schema lives under `prisma/migrations/` and can be reapplied later against any local PostgreSQL database by setting `DATABASE_URL` in the command environment.

## Deterministic seed workflow

After the migration runs, seed the minimal deterministic baseline dataset with the same env-driven database URL.

```bash
DATABASE_URL="postgresql://${USER}@localhost:5432/sobat_sql_api_local?schema=public&host=/tmp" corepack pnpm db:seed
```

The seed is intentionally scaffold-first: one bootstrap content draft plus one immutable published revision, with eight ordered roadmap levels (`L1` to `L8`) and a four-dataset backbone (e-commerce orders, HR workforce, music store, and data-job-market). Lesson, assessment, mini-project, capstone, and rubric rows stay minimal in this baseline so later tasks can expand curriculum detail without changing deterministic IDs or ordering. It also creates a bootstrap-only admin row at `admin@sobat-sql.local` with a deterministic placeholder password hash for local setup only.

## Commands

```bash
corepack pnpm db:migrate
corepack pnpm db:seed
corepack pnpm db:migrate:status
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm test:e2e
corepack pnpm build
corepack pnpm prisma:validate
```

## Env failure check

The service fails loudly when a required environment variable is missing.

```bash
cp .env.example .env
python3 - <<'PY'
from pathlib import Path
path = Path('.env')
path.write_text('\n'.join(
    line for line in path.read_text().splitlines()
    if not line.startswith('DATABASE_URL=')
) + '\n')
PY
corepack pnpm start
```

Expected result: process exits non-zero with `Missing required environment variable: DATABASE_URL`.

## Git hooks and CI

- Pre-commit hook runs `pnpm lint`, `pnpm typecheck`, and `pnpm test`.
- GitHub Actions runs the backend verification flow on Node 24, including Prisma validation, unit tests, e2e tests, and a production build.

## Task 2 contract foundation

Contract source-of-truth artifacts for the frozen backend rules live under `src/contracts/v1/`.

Scope remains limited to importable DTOs, immutable revision-binding helpers, and contract tests; do not add real learner/admin endpoints or Prisma/domain models here yet.
