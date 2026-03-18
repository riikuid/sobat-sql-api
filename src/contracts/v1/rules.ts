export const API_CONTRACT_VERSION = 'v1';

export const restoreCodeRules = Object.freeze({
  rawLength: 16,
  segmentLength: 4,
  segmentCount: 4,
  separator: '-',
  groupedFormat: 'XXXX-XXXX-XXXX-XXXX',
  alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',
  issuePlaintextOnce: true,
  storeHashedAtRest: true,
} as const);

export const gradingRules = Object.freeze({
  cluePenalty: -10,
  maxCluesPerItem: 2,
  lessonExamPassThreshold: 70,
  examRetryCapPerPublishedRevision: 3,
  lessonQuizRetries: 'unlimited',
  miniProjectRetriesUntilPass: 'unlimited',
  capstoneRetries: 'unlimited',
  capstoneCompletionThreshold: 80,
} as const);

export const sandboxRules = Object.freeze({
  statementTimeoutMs: 5_000,
  resultRowCap: 200,
  maxConcurrentSessionsPerLearner: 3,
  sessionResetIsDeterministic: true,
} as const);

export const revisionBindingRules = Object.freeze({
  bindsPublishedRevisionIdAtAttemptStart: true,
  historicalBindingsAreImmutable: true,
  learnerRecordsMustNotBackfillAcrossPublishes: true,
} as const);
