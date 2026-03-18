import {
  gradingRules,
  restoreCodeRules,
  revisionBindingRules,
  sandboxRules,
} from './rules';

describe('contract rule constants', () => {
  it('locks the grading thresholds and limits from the ADRs', () => {
    expect(gradingRules.cluePenalty).toBe(-10);
    expect(gradingRules.maxCluesPerItem).toBe(2);
    expect(gradingRules.lessonExamPassThreshold).toBe(70);
    expect(gradingRules.examRetryCapPerPublishedRevision).toBe(3);
    expect(gradingRules.capstoneCompletionThreshold).toBe(80);
  });

  it('keeps the restore code issuance format frozen', () => {
    expect(restoreCodeRules.groupedFormat).toBe('XXXX-XXXX-XXXX-XXXX');
    expect(restoreCodeRules.segmentLength).toBe(4);
    expect(restoreCodeRules.segmentCount).toBe(4);
    expect(restoreCodeRules.rawLength).toBe(16);
  });

  it('keeps the sandbox safety limits frozen', () => {
    expect(sandboxRules.statementTimeoutMs).toBe(5_000);
    expect(sandboxRules.resultRowCap).toBe(200);
    expect(sandboxRules.maxConcurrentSessionsPerLearner).toBe(3);
  });

  it('marks revision bindings as immutable contract behavior', () => {
    expect(revisionBindingRules.bindsPublishedRevisionIdAtAttemptStart).toBe(
      true,
    );
    expect(revisionBindingRules.historicalBindingsAreImmutable).toBe(true);
    expect(
      revisionBindingRules.learnerRecordsMustNotBackfillAcrossPublishes,
    ).toBe(true);
  });
});
