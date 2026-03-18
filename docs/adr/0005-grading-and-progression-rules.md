# ADR 0005: Grading and Progression Rules

- Status: Accepted
- Date: 2026-03-18
- Owners: Backend maintainers

## Context

Scoring behavior, retry limits, and completion thresholds must be deterministic and explicit before contract and schema implementation.

## Decision

1. Clue penalty is fixed at `-10` per clue used on the current attempt.
2. Maximum clue reveals per assessment item is `2`.
3. Pass threshold for lesson/exam scoring is `70`.
4. Level exam retries are capped at `3` per published revision.
5. Lesson quiz retries are unlimited.
6. Mini-project retries are unlimited until pass.
7. Capstone retries are unlimited, but roadmap completion requires capstone rubric score `>= 80`.

## Consequences

1. Scoring engine must persist score breakdowns that include clue deductions.
2. Retry tracking must be revision-aware for exams, not global across revisions.
3. Progress gating logic must use these fixed thresholds and limits, with no implicit overrides.
4. Contract tests must assert each numeric rule (`-10`, `2`, `70`, `3`, `80`) to prevent drift.
