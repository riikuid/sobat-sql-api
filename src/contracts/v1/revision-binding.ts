export interface NewRevisionBoundAttemptInput {
  attemptId: string;
  learnerId: string;
  publishedRevisionId: string;
  boundAt: string;
}

export interface RevisionBoundAttemptRecord extends NewRevisionBoundAttemptInput {
  readonly publishedRevisionId: string;
}

export function createRevisionBoundAttempt(
  input: NewRevisionBoundAttemptInput,
): Readonly<RevisionBoundAttemptRecord> {
  return Object.freeze({ ...input });
}

export function appendRevisionBoundAttempt(
  history: readonly RevisionBoundAttemptRecord[],
  input: NewRevisionBoundAttemptInput,
): readonly Readonly<RevisionBoundAttemptRecord>[] {
  const frozenHistory = history.map((entry) =>
    createRevisionBoundAttempt(entry),
  );

  return Object.freeze([
    ...frozenHistory,
    createRevisionBoundAttempt(input),
  ] as const);
}
