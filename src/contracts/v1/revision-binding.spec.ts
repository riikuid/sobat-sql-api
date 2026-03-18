import {
  appendRevisionBoundAttempt,
  createRevisionBoundAttempt,
} from './revision-binding';

describe('revision binding contracts', () => {
  it('binds an attempt to the published revision in effect at attempt start', () => {
    const attempt = createRevisionBoundAttempt({
      attemptId: 'attempt-1',
      learnerId: 'learner-1',
      publishedRevisionId: 'revision-2026-03-18',
      boundAt: '2026-03-18T10:00:00.000Z',
    });

    expect(attempt).toEqual({
      attemptId: 'attempt-1',
      learnerId: 'learner-1',
      publishedRevisionId: 'revision-2026-03-18',
      boundAt: '2026-03-18T10:00:00.000Z',
    });
    expect(Object.isFrozen(attempt)).toBe(true);
  });

  it('preserves historical revision bindings after a later publish', () => {
    const initialHistory = appendRevisionBoundAttempt([], {
      attemptId: 'attempt-1',
      learnerId: 'learner-1',
      publishedRevisionId: 'revision-a',
      boundAt: '2026-03-18T10:00:00.000Z',
    });

    const afterNewPublish = appendRevisionBoundAttempt(initialHistory, {
      attemptId: 'attempt-2',
      learnerId: 'learner-1',
      publishedRevisionId: 'revision-b',
      boundAt: '2026-03-18T11:00:00.000Z',
    });

    expect(afterNewPublish).toEqual([
      {
        attemptId: 'attempt-1',
        learnerId: 'learner-1',
        publishedRevisionId: 'revision-a',
        boundAt: '2026-03-18T10:00:00.000Z',
      },
      {
        attemptId: 'attempt-2',
        learnerId: 'learner-1',
        publishedRevisionId: 'revision-b',
        boundAt: '2026-03-18T11:00:00.000Z',
      },
    ]);
    expect(initialHistory).toEqual([
      {
        attemptId: 'attempt-1',
        learnerId: 'learner-1',
        publishedRevisionId: 'revision-a',
        boundAt: '2026-03-18T10:00:00.000Z',
      },
    ]);
    expect(afterNewPublish[0].publishedRevisionId).toBe('revision-a');
    expect(afterNewPublish[1].publishedRevisionId).toBe('revision-b');
    expect(Object.isFrozen(afterNewPublish)).toBe(true);
    expect(Object.isFrozen(afterNewPublish[0])).toBe(true);
    expect(Object.isFrozen(afterNewPublish[1])).toBe(true);
  });

  it('rejects mutation of an existing historical binding', () => {
    const history = appendRevisionBoundAttempt([], {
      attemptId: 'attempt-1',
      learnerId: 'learner-1',
      publishedRevisionId: 'revision-a',
      boundAt: '2026-03-18T10:00:00.000Z',
    });

    expect(() => {
      (history[0] as { publishedRevisionId: string }).publishedRevisionId =
        'revision-b';
    }).toThrow(TypeError);
    expect(history[0].publishedRevisionId).toBe('revision-a');
  });
});
