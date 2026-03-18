# ADR 0002: Env and Config Policy

- Status: Accepted
- Date: 2026-03-18
- Owners: Backend maintainers

## Context

The backend must avoid guessed credentials and hidden defaults. Plan guardrails require all configuration to come from runtime environment variables.

## Decision

1. Read runtime configuration from `process.env` only.
2. Keep required keys explicit and fail fast on startup if a required key is missing.
3. Do not hardcode secrets, credential fallbacks, or inferred environment values in source code.
4. Keep `.env.example` as non-secret documentation only, never as production secret storage.

## Consequences

1. Config modules and DTO validation must treat env access as explicit contracts.
2. Local, CI, and production environments must all provide required keys through env injection.
3. Missing keys become immediate startup/test failures instead of delayed runtime failures.
4. Any new required env key must be documented in `.env.example` and README in the same change.
