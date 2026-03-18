import { Test, type TestingModule } from '@nestjs/testing';
import { type AnonymousLearner } from '@prisma/client';
import { IDS, seedMinimalBaseline } from '../../prisma/seed';
import { PrismaModule } from '../prisma/prisma.module';
import { PrismaService } from '../prisma/prisma.service';
import { PublishedRevisionModule } from './published-revision.module';
import { PublishedRevisionStore } from './published-revision.store';

describe('PublishedRevisionStore integration', () => {
  let moduleRef: TestingModule;
  let prisma: PrismaService;
  let store: PublishedRevisionStore;
  let createdPublishedRevisionIds: string[];
  let learnerIds: string[];

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [PrismaModule, PublishedRevisionModule],
    }).compile();

    prisma = moduleRef.get(PrismaService);
    store = moduleRef.get(PublishedRevisionStore);
  });

  beforeEach(async () => {
    createdPublishedRevisionIds = [];
    learnerIds = [];
    await seedMinimalBaseline(prisma);
  });

  afterEach(async () => {
    if (learnerIds.length > 0) {
      await prisma.progressSnapshot.deleteMany({
        where: { learnerId: { in: learnerIds } },
      });
      await prisma.assessmentAttempt.deleteMany({
        where: { learnerId: { in: learnerIds } },
      });
      await prisma.anonymousLearner.deleteMany({
        where: { id: { in: learnerIds } },
      });
    }

    if (createdPublishedRevisionIds.length > 0) {
      await prisma.assessmentClueRevision.deleteMany({
        where: { publishedRevisionId: { in: createdPublishedRevisionIds } },
      });
      await prisma.rubricCriterionRevision.deleteMany({
        where: { publishedRevisionId: { in: createdPublishedRevisionIds } },
      });
      await prisma.assessmentItemRevision.deleteMany({
        where: { publishedRevisionId: { in: createdPublishedRevisionIds } },
      });
      await prisma.lessonRevision.deleteMany({
        where: { publishedRevisionId: { in: createdPublishedRevisionIds } },
      });
      await prisma.miniProjectRevision.deleteMany({
        where: { publishedRevisionId: { in: createdPublishedRevisionIds } },
      });
      await prisma.capstoneRevision.deleteMany({
        where: { publishedRevisionId: { in: createdPublishedRevisionIds } },
      });
      await prisma.roadmapLevelRevision.deleteMany({
        where: { publishedRevisionId: { in: createdPublishedRevisionIds } },
      });
      await prisma.sandboxDatasetRevision.deleteMany({
        where: { publishedRevisionId: { in: createdPublishedRevisionIds } },
      });
      await prisma.publishedRevision.deleteMany({
        where: { id: { in: createdPublishedRevisionIds } },
      });
    }
  });

  afterAll(async () => {
    await moduleRef.close();
    await prisma.$disconnect();
  });

  it('keeps earlier published snapshot rows unchanged after draft edits and a later publish', async () => {
    const originalPublishedRevision =
      await prisma.publishedRevision.findUniqueOrThrow({
        where: { id: IDS.publishedRevision },
      });
    const originalLessonRevision =
      await prisma.lessonRevision.findUniqueOrThrow({
        where: { id: IDS.lessonRevision },
      });
    const originalAssessmentItemRevision =
      await prisma.assessmentItemRevision.findUniqueOrThrow({
        where: { id: IDS.assessmentItemRevision },
      });
    const originalAssessmentClueRevision =
      await prisma.assessmentClueRevision.findUniqueOrThrow({
        where: { id: IDS.assessmentClueRevision },
      });

    await prisma.draftLesson.update({
      where: { id: IDS.lessonDraft },
      data: {
        title: 'Select, From, Where, and Order By',
        contentMarkdown:
          'Use `SELECT`, `FROM`, `WHERE`, and `ORDER BY` together to answer and sort a focused business question.',
      },
    });
    await prisma.draftAssessmentItem.update({
      where: { id: IDS.assessmentItemDraft },
      data: {
        prompt:
          'Write SQL that returns paid orders and sorts them by creation time.',
      },
    });
    await prisma.draftAssessmentClue.update({
      where: { id: IDS.assessmentClueDraft },
      data: {
        clueText:
          'Filter on `payment_status` first, then sort the matching rows by the timestamp column.',
      },
    });

    const revisionB = await store.createPublishedRevisionSnapshot({
      sourceDraftId: IDS.contentDraft,
      publishedByAdminId: IDS.adminUser,
      priorPublishedRevisionId: IDS.publishedRevision,
      publishNotes: 'Second snapshot after draft copy updates.',
      publishedAt: new Date('2026-03-18T03:00:00.000Z'),
      learnerVisibleAt: new Date('2026-03-18T03:05:00.000Z'),
    });

    createdPublishedRevisionIds.push(revisionB.id);

    const persistedOriginalPublishedRevision =
      await prisma.publishedRevision.findUniqueOrThrow({
        where: { id: IDS.publishedRevision },
      });
    const persistedOriginalLessonRevision =
      await prisma.lessonRevision.findUniqueOrThrow({
        where: { id: IDS.lessonRevision },
      });
    const persistedOriginalAssessmentItemRevision =
      await prisma.assessmentItemRevision.findUniqueOrThrow({
        where: { id: IDS.assessmentItemRevision },
      });
    const persistedOriginalAssessmentClueRevision =
      await prisma.assessmentClueRevision.findUniqueOrThrow({
        where: { id: IDS.assessmentClueRevision },
      });
    const revisionBLesson = await prisma.lessonRevision.findFirstOrThrow({
      where: {
        publishedRevisionId: revisionB.id,
        sourceLessonDraftId: IDS.lessonDraft,
      },
    });
    const revisionBAssessmentItem =
      await prisma.assessmentItemRevision.findFirstOrThrow({
        where: {
          publishedRevisionId: revisionB.id,
          sourceAssessmentDraftId: IDS.assessmentItemDraft,
        },
      });
    const revisionBAssessmentClue =
      await prisma.assessmentClueRevision.findFirstOrThrow({
        where: {
          publishedRevisionId: revisionB.id,
          sourceAssessmentClueDraftId: IDS.assessmentClueDraft,
        },
      });

    expect(persistedOriginalPublishedRevision).toMatchObject({
      id: originalPublishedRevision.id,
      priorPublishedRevisionId:
        originalPublishedRevision.priorPublishedRevisionId,
      publishNotes: originalPublishedRevision.publishNotes,
      immutableSnapshotCreated: true,
    });
    expect(persistedOriginalLessonRevision).toMatchObject({
      id: originalLessonRevision.id,
      title: originalLessonRevision.title,
      contentMarkdown: originalLessonRevision.contentMarkdown,
    });
    expect(persistedOriginalAssessmentItemRevision).toMatchObject({
      id: originalAssessmentItemRevision.id,
      prompt: originalAssessmentItemRevision.prompt,
    });
    expect(persistedOriginalAssessmentClueRevision).toMatchObject({
      id: originalAssessmentClueRevision.id,
      clueText: originalAssessmentClueRevision.clueText,
    });
    expect(revisionB.priorPublishedRevisionId).toBe(IDS.publishedRevision);
    expect(revisionBLesson.title).toBe('Select, From, Where, and Order By');
    expect(revisionBLesson.contentMarkdown).toBe(
      'Use `SELECT`, `FROM`, `WHERE`, and `ORDER BY` together to answer and sort a focused business question.',
    );
    expect(revisionBAssessmentItem.prompt).toBe(
      'Write SQL that returns paid orders and sorts them by creation time.',
    );
    expect(revisionBAssessmentClue.clueText).toBe(
      'Filter on `payment_status` first, then sort the matching rows by the timestamp column.',
    );
    expect(revisionBLesson.id).not.toBe(IDS.lessonRevision);
    expect(revisionBAssessmentItem.id).not.toBe(IDS.assessmentItemRevision);
    expect(revisionBAssessmentClue.id).not.toBe(IDS.assessmentClueRevision);
  });

  it('keeps learner history bound to revision A after revision B is published', async () => {
    const learner = await createAnonymousLearner();
    const baselineAssessmentItem =
      await prisma.assessmentItemRevision.findUniqueOrThrow({
        where: { id: IDS.assessmentItemRevision },
      });

    const attempt = await prisma.assessmentAttempt.create({
      data: {
        learnerId: learner.id,
        publishedRevisionId: IDS.publishedRevision,
        assessmentItemRevisionId: baselineAssessmentItem.id,
        cluePenaltyPerUse: baselineAssessmentItem.cluePenaltyPerUse,
        maxCluesPerItem: baselineAssessmentItem.maxClues,
        passThreshold: baselineAssessmentItem.passThreshold,
      },
    });
    const progressSnapshot = await prisma.progressSnapshot.create({
      data: {
        learnerId: learner.id,
        activePublishedRevisionId: IDS.publishedRevision,
        lastVisitedLevelRevisionId: IDS.roadmapLevelRevision,
        lastVisitedLessonRevisionId: IDS.lessonRevision,
        latestAssessmentAttemptId: attempt.id,
      },
    });

    await prisma.draftLesson.update({
      where: { id: IDS.lessonDraft },
      data: {
        title: 'Select, From, Where, and Group By',
      },
    });
    await prisma.draftAssessmentItem.update({
      where: { id: IDS.assessmentItemDraft },
      data: {
        prompt: 'Write SQL that returns paid orders grouped by customer.',
      },
    });

    const revisionB = await store.createPublishedRevisionSnapshot({
      sourceDraftId: IDS.contentDraft,
      publishedByAdminId: IDS.adminUser,
      priorPublishedRevisionId: IDS.publishedRevision,
      publishNotes: 'Second snapshot after learner history already exists.',
      publishedAt: new Date('2026-03-18T04:00:00.000Z'),
      learnerVisibleAt: new Date('2026-03-18T04:00:00.000Z'),
    });

    createdPublishedRevisionIds.push(revisionB.id);

    const persistedAttempt = await prisma.assessmentAttempt.findUniqueOrThrow({
      where: { id: attempt.id },
      include: {
        publishedRevision: true,
        assessmentItemRevision: true,
      },
    });
    const persistedProgressSnapshot =
      await prisma.progressSnapshot.findUniqueOrThrow({
        where: { id: progressSnapshot.id },
        include: {
          activePublishedRevision: true,
          lastVisitedLessonRevision: true,
          latestAssessmentAttempt: {
            include: {
              assessmentItemRevision: true,
            },
          },
        },
      });
    const revisionBLesson = await prisma.lessonRevision.findFirstOrThrow({
      where: {
        publishedRevisionId: revisionB.id,
        sourceLessonDraftId: IDS.lessonDraft,
      },
    });
    const revisionBAssessmentItem =
      await prisma.assessmentItemRevision.findFirstOrThrow({
        where: {
          publishedRevisionId: revisionB.id,
          sourceAssessmentDraftId: IDS.assessmentItemDraft,
        },
      });

    expect(persistedAttempt.publishedRevisionId).toBe(IDS.publishedRevision);
    expect(persistedAttempt.assessmentItemRevisionId).toBe(
      IDS.assessmentItemRevision,
    );
    expect(persistedAttempt.publishedRevision.id).toBe(IDS.publishedRevision);
    expect(persistedAttempt.assessmentItemRevision.publishedRevisionId).toBe(
      IDS.publishedRevision,
    );
    expect(persistedAttempt.assessmentItemRevision.prompt).toBe(
      'Write SQL that returns paid orders only.',
    );
    expect(persistedProgressSnapshot.activePublishedRevisionId).toBe(
      IDS.publishedRevision,
    );
    expect(persistedProgressSnapshot.lastVisitedLessonRevisionId).toBe(
      IDS.lessonRevision,
    );
    expect(persistedProgressSnapshot.activePublishedRevision.id).toBe(
      IDS.publishedRevision,
    );
    expect(persistedProgressSnapshot.lastVisitedLessonRevision?.title).toBe(
      'Select, From, Where',
    );
    expect(
      persistedProgressSnapshot.latestAssessmentAttempt?.assessmentItemRevision
        .prompt,
    ).toBe('Write SQL that returns paid orders only.');
    expect(revisionBLesson.title).toBe('Select, From, Where, and Group By');
    expect(revisionBAssessmentItem.prompt).toBe(
      'Write SQL that returns paid orders grouped by customer.',
    );
  });

  async function createAnonymousLearner(): Promise<AnonymousLearner> {
    const learner = await prisma.anonymousLearner.create({ data: {} });

    learnerIds.push(learner.id);

    return learner;
  }
});
