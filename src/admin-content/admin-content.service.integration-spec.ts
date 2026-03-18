import { Test, type TestingModule } from '@nestjs/testing';
import { IDS, seedMinimalBaseline } from '../../prisma/seed';
import { PrismaModule } from '../prisma/prisma.module';
import { PrismaService } from '../prisma/prisma.service';
import { AdminContentModule } from './admin-content.module';
import { AdminContentService } from './admin-content.service';

describe('AdminContentService integration', () => {
  let moduleRef: TestingModule;
  let prisma: PrismaService;
  let service: AdminContentService;
  let createdPublishedRevisionIds: string[];

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [PrismaModule, AdminContentModule],
    }).compile();

    prisma = moduleRef.get(PrismaService);
    service = moduleRef.get(AdminContentService);
  });

  beforeEach(async () => {
    createdPublishedRevisionIds = [];
    await seedMinimalBaseline(prisma);
  });

  afterEach(async () => {
    if (createdPublishedRevisionIds.length === 0) {
      return;
    }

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
  });

  afterAll(async () => {
    await moduleRef.close();
    await prisma.$disconnect();
  });

  it('lists the current active draft root with the latest published revision summary', async () => {
    const draftRoots = await service.listCurrentDraftRoots();

    expect(draftRoots).toHaveLength(1);
    expect(draftRoots[0]).toMatchObject({
      id: IDS.contentDraft,
      slug: 'baseline-sql-foundations',
      title: 'Baseline SQL Foundations',
      status: 'ACTIVE',
      counts: {
        roadmapLevels: 8,
        lessons: 24,
        assessmentItems: 9,
        datasets: 4,
        miniProjects: 8,
        capstones: 1,
      },
      latestPublishedRevision: {
        id: IDS.publishedRevision,
        priorPublishedRevisionId: null,
        immutableSnapshotCreated: true,
      },
    });
  });

  it('returns draft preview data without mutating the current published snapshot', async () => {
    await prisma.draftLesson.update({
      where: { id: IDS.lessonDraft },
      data: {
        title: 'Draft Preview Only Lesson Title',
        contentMarkdown:
          'This markdown belongs only to the editable draft preview tree.',
      },
    });
    await prisma.draftAssessmentItem.update({
      where: { id: IDS.assessmentItemDraft },
      data: {
        prompt:
          'Draft preview should show this learner quiz prompt before publish.',
      },
    });

    const draftPreview = await service.getDraftPreview(IDS.contentDraft);
    const firstLevel = draftPreview.roadmapLevels.find(
      (roadmapLevel) => roadmapLevel.id === IDS.roadmapLevelDraft,
    );
    const firstLesson = firstLevel?.lessons.find(
      (lesson) => lesson.id === IDS.lessonDraft,
    );
    const firstLessonQuiz = firstLesson?.assessmentItems.find(
      (assessmentItem) => assessmentItem.id === IDS.assessmentItemDraft,
    );
    const publishedLesson = await prisma.lessonRevision.findUniqueOrThrow({
      where: { id: IDS.lessonRevision },
    });
    const publishedAssessmentItem =
      await prisma.assessmentItemRevision.findUniqueOrThrow({
        where: { id: IDS.assessmentItemRevision },
      });

    expect(firstLevel).toBeDefined();
    expect(firstLesson).toMatchObject({
      id: IDS.lessonDraft,
      title: 'Draft Preview Only Lesson Title',
      contentMarkdown:
        'This markdown belongs only to the editable draft preview tree.',
    });
    expect(firstLessonQuiz).toMatchObject({
      id: IDS.assessmentItemDraft,
      prompt:
        'Draft preview should show this learner quiz prompt before publish.',
    });
    expect(draftPreview.latestPublishedRevision?.id).toBe(
      IDS.publishedRevision,
    );
    expect(publishedLesson).toMatchObject({
      id: IDS.lessonRevision,
      title: 'Select, From, Where',
      contentMarkdown:
        'Use `SELECT`, `FROM`, and `WHERE` together to answer a focused business question.',
    });
    expect(publishedAssessmentItem).toMatchObject({
      id: IDS.assessmentItemRevision,
      prompt: 'Write SQL that returns paid orders only.',
    });
  });

  it('publishes a new immutable revision from the current draft and advances draft lineage', async () => {
    const originalPublishedLesson =
      await prisma.lessonRevision.findUniqueOrThrow({
        where: { id: IDS.lessonRevision },
      });

    await prisma.draftLesson.update({
      where: { id: IDS.lessonDraft },
      data: {
        title: 'Published Revision B Lesson Title',
        contentMarkdown:
          'This lesson copy should be captured only in the newly published revision.',
      },
    });

    const revisionB = await service.publishDraftRevision({
      draftId: IDS.contentDraft,
      publishedByAdminId: IDS.adminUser,
      publishNotes: 'Admin workflow publish from current draft.',
      publishedAt: new Date('2026-03-18T05:00:00.000Z'),
      learnerVisibleAt: new Date('2026-03-18T05:05:00.000Z'),
    });

    createdPublishedRevisionIds.push(revisionB.id);

    const revisionBLesson = await prisma.lessonRevision.findFirstOrThrow({
      where: {
        publishedRevisionId: revisionB.id,
        sourceLessonDraftId: IDS.lessonDraft,
      },
    });
    const persistedOriginalPublishedLesson =
      await prisma.lessonRevision.findUniqueOrThrow({
        where: { id: IDS.lessonRevision },
      });
    const draftRootsAfterPublish = await service.listCurrentDraftRoots();

    expect(revisionB.priorPublishedRevisionId).toBe(IDS.publishedRevision);
    expect(revisionB.immutableSnapshotCreated).toBe(true);
    expect(revisionBLesson).toMatchObject({
      publishedRevisionId: revisionB.id,
      title: 'Published Revision B Lesson Title',
      contentMarkdown:
        'This lesson copy should be captured only in the newly published revision.',
    });
    expect(revisionBLesson.id).not.toBe(IDS.lessonRevision);
    expect(persistedOriginalPublishedLesson).toMatchObject({
      id: originalPublishedLesson.id,
      title: originalPublishedLesson.title,
      contentMarkdown: originalPublishedLesson.contentMarkdown,
    });
    expect(draftRootsAfterPublish[0]?.latestPublishedRevision).toMatchObject({
      id: revisionB.id,
      priorPublishedRevisionId: IDS.publishedRevision,
    });
  });
});
