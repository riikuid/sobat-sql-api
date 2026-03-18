# ADR 0003: Anonymous Restore Code Model

- Status: Accepted
- Date: 2026-03-18
- Owners: Backend maintainers

## Context

Learner v1 runs without account auth. Progress recovery depends on a restore code that must be secure enough for cross-device recovery and safe storage.

## Decision

1. Learner identity remains anonymous in v1, with restore code as the recovery credential.
2. Restore code format is fixed to 16 uppercase base32 characters grouped as `XXXX-XXXX-XXXX-XXXX`.
3. Restore code is shown once to learner at issuance time and not re-displayed in plaintext after issuance.
4. Backend stores restore code as a hash at rest, never plaintext.
5. Restore lookup endpoints must be rate-limited and auditable to reduce brute-force abuse.

## Consequences

1. API contracts must return the plaintext restore code only at creation time.
2. Persistence schema must store hash + metadata (issuer/learner binding, created time, rate-limit counters or linked audit data), not raw code.
3. Resume flows must verify hash comparisons and enforce throttling before progress restore.
4. Any change to code length, alphabet, or grouping requires a new ADR and migration plan.
