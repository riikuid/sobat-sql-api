import 'dotenv/config';

import {
  AdminRole,
  AssessmentKind,
  DraftStatus,
  PrismaClient,
} from '@prisma/client';

import { loadEnv } from '../src/config/env';

const prisma = new PrismaClient();

const PUBLISHED_AT = new Date('2026-03-18T00:00:00.000Z');

export const IDS = {
  adminUser: '11111111-1111-1111-1111-111111111111',
  contentDraft: '22222222-2222-2222-2222-222222222222',
  roadmapLevelDraft: '33333333-3333-3333-3333-333333333333',
  lessonDraft: '44444444-4444-4444-4444-444444444444',
  assessmentItemDraft: '55555555-5555-5555-5555-555555555555',
  assessmentClueDraft: '66666666-6666-6666-6666-666666666666',
  sandboxDatasetDraft: '77777777-7777-7777-7777-777777777777',
  miniProjectDraft: '88888888-8888-8888-8888-888888888888',
  capstoneDraft: '99999999-9999-9999-9999-999999999999',
  rubricCriterionDraft: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  publishedRevision: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
  roadmapLevelRevision: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
  lessonRevision: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
  assessmentItemRevision: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
  assessmentClueRevision: 'ffffffff-ffff-ffff-ffff-ffffffffffff',
  sandboxDatasetRevision: '12121212-1212-1212-1212-121212121212',
  miniProjectRevision: '13131313-1313-1313-1313-131313131313',
  capstoneRevision: '14141414-1414-1414-1414-141414141414',
  rubricCriterionRevision: '15151515-1515-1515-1515-151515151515',
} as const;

const LEGACY_IDS = {
  anonymousLearner: '12345678-1234-1234-1234-123456789abc',
  draftSandboxDataset: '55555555-5555-5555-5555-555555555555',
  draftAssessmentItem: '66666666-6666-6666-6666-666666666666',
  draftAssessmentClues: [
    '77777777-7777-7777-7777-777777777771',
    '77777777-7777-7777-7777-777777777772',
  ],
  draftMiniProject: '88888888-8888-8888-8888-888888888881',
  draftCapstone: '88888888-8888-8888-8888-888888888882',
  draftRubricCriteria: [
    '99999999-9999-9999-9999-999999999991',
    '99999999-9999-9999-9999-999999999992',
  ],
  publishedRevision: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  roadmapLevelRevision: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
  lessonRevision: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
  sandboxDatasetRevision: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
  assessmentClueRevisions: [
    'f1111111-1111-1111-1111-111111111111',
    'f2222222-2222-2222-2222-222222222222',
  ],
  miniProjectRevision: 'f3333333-3333-3333-3333-333333333333',
  capstoneRevision: 'f4444444-4444-4444-4444-444444444444',
  rubricCriterionRevisions: [
    'f5555555-5555-5555-5555-555555555555',
    'f6666666-6666-6666-6666-666666666666',
  ],
} as const;

export async function seedMinimalBaseline(
  prismaClient: PrismaClient = prisma,
): Promise<void> {
  await prismaClient.$transaction([
    prismaClient.rubricCriterionRevision.deleteMany({
      where: { id: { in: [...LEGACY_IDS.rubricCriterionRevisions] } },
    }),
    prismaClient.assessmentClueRevision.deleteMany({
      where: { id: { in: [...LEGACY_IDS.assessmentClueRevisions] } },
    }),
    prismaClient.miniProjectRevision.deleteMany({
      where: { id: LEGACY_IDS.miniProjectRevision },
    }),
    prismaClient.capstoneRevision.deleteMany({
      where: { id: LEGACY_IDS.capstoneRevision },
    }),
    prismaClient.lessonRevision.deleteMany({
      where: { id: LEGACY_IDS.lessonRevision },
    }),
    prismaClient.roadmapLevelRevision.deleteMany({
      where: { id: LEGACY_IDS.roadmapLevelRevision },
    }),
    prismaClient.sandboxDatasetRevision.deleteMany({
      where: { id: LEGACY_IDS.sandboxDatasetRevision },
    }),
    prismaClient.publishedRevision.deleteMany({
      where: { id: LEGACY_IDS.publishedRevision },
    }),
    prismaClient.draftAssessmentClue.deleteMany({
      where: { id: { in: [...LEGACY_IDS.draftAssessmentClues] } },
    }),
    prismaClient.draftRubricCriterion.deleteMany({
      where: { id: { in: [...LEGACY_IDS.draftRubricCriteria] } },
    }),
    prismaClient.draftAssessmentItem.deleteMany({
      where: { id: LEGACY_IDS.draftAssessmentItem },
    }),
    prismaClient.draftMiniProject.deleteMany({
      where: { id: LEGACY_IDS.draftMiniProject },
    }),
    prismaClient.draftCapstone.deleteMany({
      where: { id: LEGACY_IDS.draftCapstone },
    }),
    prismaClient.draftSandboxDataset.deleteMany({
      where: { id: LEGACY_IDS.draftSandboxDataset },
    }),
    prismaClient.anonymousLearner.deleteMany({
      where: { id: LEGACY_IDS.anonymousLearner },
    }),
    prismaClient.adminUser.upsert({
      where: { id: IDS.adminUser },
      update: {
        email: 'admin@sobat-sql.local',
        passwordHash: 'bootstrap-placeholder-password-hash',
        role: AdminRole.CONTENT_ADMIN,
        isActive: true,
      },
      create: {
        id: IDS.adminUser,
        email: 'admin@sobat-sql.local',
        passwordHash: 'bootstrap-placeholder-password-hash',
        role: AdminRole.CONTENT_ADMIN,
        isActive: true,
      },
    }),
    prismaClient.contentDraft.upsert({
      where: { id: IDS.contentDraft },
      update: {
        slug: 'baseline-sql-foundations',
        title: 'Baseline SQL Foundations',
        status: DraftStatus.ACTIVE,
        notes:
          'Minimal deterministic seed draft for local schema verification.',
        createdByAdminId: IDS.adminUser,
        updatedByAdminId: IDS.adminUser,
      },
      create: {
        id: IDS.contentDraft,
        slug: 'baseline-sql-foundations',
        title: 'Baseline SQL Foundations',
        status: DraftStatus.ACTIVE,
        notes:
          'Minimal deterministic seed draft for local schema verification.',
        createdByAdminId: IDS.adminUser,
        updatedByAdminId: IDS.adminUser,
      },
    }),
    prismaClient.draftRoadmapLevel.upsert({
      where: { id: IDS.roadmapLevelDraft },
      update: {
        draftId: IDS.contentDraft,
        prerequisiteLevelId: null,
        slug: 'sql-basics',
        code: 'L1',
        title: 'SQL Basics',
        description: 'Foundational querying concepts for the baseline seed.',
        sortOrder: 1,
      },
      create: {
        id: IDS.roadmapLevelDraft,
        draftId: IDS.contentDraft,
        prerequisiteLevelId: null,
        slug: 'sql-basics',
        code: 'L1',
        title: 'SQL Basics',
        description: 'Foundational querying concepts for the baseline seed.',
        sortOrder: 1,
      },
    }),
    prismaClient.draftLesson.upsert({
      where: { id: IDS.lessonDraft },
      update: {
        draftId: IDS.contentDraft,
        levelDraftId: IDS.roadmapLevelDraft,
        slug: 'select-from-where',
        title: 'Select, From, Where',
        learningObjectives:
          'Read rows from a table and filter them with a simple predicate.',
        contentMarkdown:
          'Use `SELECT`, `FROM`, and `WHERE` together to answer a focused business question.',
        sortOrder: 1,
      },
      create: {
        id: IDS.lessonDraft,
        draftId: IDS.contentDraft,
        levelDraftId: IDS.roadmapLevelDraft,
        slug: 'select-from-where',
        title: 'Select, From, Where',
        learningObjectives:
          'Read rows from a table and filter them with a simple predicate.',
        contentMarkdown:
          'Use `SELECT`, `FROM`, and `WHERE` together to answer a focused business question.',
        sortOrder: 1,
      },
    }),
    prismaClient.draftSandboxDataset.upsert({
      where: { id: IDS.sandboxDatasetDraft },
      update: {
        draftId: IDS.contentDraft,
        slug: 'customer-orders-baseline',
        name: 'Customer Orders Baseline',
        description:
          'Tiny placeholder dataset used by the baseline assessment and projects.',
        schemaName: 'customer_orders_baseline',
        isReadonlyBaseline: true,
      },
      create: {
        id: IDS.sandboxDatasetDraft,
        draftId: IDS.contentDraft,
        slug: 'customer-orders-baseline',
        name: 'Customer Orders Baseline',
        description:
          'Tiny placeholder dataset used by the baseline assessment and projects.',
        schemaName: 'customer_orders_baseline',
        isReadonlyBaseline: true,
      },
    }),
    prismaClient.draftAssessmentItem.upsert({
      where: { id: IDS.assessmentItemDraft },
      update: {
        draftId: IDS.contentDraft,
        lessonDraftId: IDS.lessonDraft,
        levelDraftId: null,
        datasetDraftId: IDS.sandboxDatasetDraft,
        kind: AssessmentKind.LESSON_QUIZ,
        slug: 'filter-paid-orders',
        prompt: 'Write SQL that returns paid orders only.',
        sortOrder: 1,
        passThreshold: 70,
        maxClues: 1,
        retryLimit: 3,
        expectedAnswerSql:
          "SELECT * FROM orders WHERE payment_status = 'paid';",
      },
      create: {
        id: IDS.assessmentItemDraft,
        draftId: IDS.contentDraft,
        lessonDraftId: IDS.lessonDraft,
        levelDraftId: null,
        datasetDraftId: IDS.sandboxDatasetDraft,
        kind: AssessmentKind.LESSON_QUIZ,
        slug: 'filter-paid-orders',
        prompt: 'Write SQL that returns paid orders only.',
        sortOrder: 1,
        passThreshold: 70,
        maxClues: 1,
        retryLimit: 3,
        expectedAnswerSql:
          "SELECT * FROM orders WHERE payment_status = 'paid';",
      },
    }),
    prismaClient.draftAssessmentClue.upsert({
      where: { id: IDS.assessmentClueDraft },
      update: {
        assessmentItemDraftId: IDS.assessmentItemDraft,
        sortOrder: 1,
        clueText: 'Filter on the `payment_status` column.',
        penalty: -10,
      },
      create: {
        id: IDS.assessmentClueDraft,
        assessmentItemDraftId: IDS.assessmentItemDraft,
        sortOrder: 1,
        clueText: 'Filter on the `payment_status` column.',
        penalty: -10,
      },
    }),
    prismaClient.draftMiniProject.upsert({
      where: { id: IDS.miniProjectDraft },
      update: {
        draftId: IDS.contentDraft,
        levelDraftId: IDS.roadmapLevelDraft,
        datasetDraftId: IDS.sandboxDatasetDraft,
        slug: 'orders-health-check',
        title: 'Orders Health Check',
        brief:
          'Summarize the current state of the orders table for an operations handoff.',
        passThreshold: 80,
      },
      create: {
        id: IDS.miniProjectDraft,
        draftId: IDS.contentDraft,
        levelDraftId: IDS.roadmapLevelDraft,
        datasetDraftId: IDS.sandboxDatasetDraft,
        slug: 'orders-health-check',
        title: 'Orders Health Check',
        brief:
          'Summarize the current state of the orders table for an operations handoff.',
        passThreshold: 80,
      },
    }),
    prismaClient.draftCapstone.upsert({
      where: { id: IDS.capstoneDraft },
      update: {
        draftId: IDS.contentDraft,
        levelDraftId: IDS.roadmapLevelDraft,
        datasetDraftId: IDS.sandboxDatasetDraft,
        slug: 'customer-retention-review',
        title: 'Customer Retention Review',
        brief:
          'Prepare a compact retention readout from the baseline customer order data.',
        completionThreshold: 80,
      },
      create: {
        id: IDS.capstoneDraft,
        draftId: IDS.contentDraft,
        levelDraftId: IDS.roadmapLevelDraft,
        datasetDraftId: IDS.sandboxDatasetDraft,
        slug: 'customer-retention-review',
        title: 'Customer Retention Review',
        brief:
          'Prepare a compact retention readout from the baseline customer order data.',
        completionThreshold: 80,
      },
    }),
    prismaClient.draftRubricCriterion.upsert({
      where: { id: IDS.rubricCriterionDraft },
      update: {
        miniProjectDraftId: IDS.miniProjectDraft,
        capstoneDraftId: null,
        slug: 'correctness',
        label: 'Correctness',
        description:
          'Returned result set answers the stated question accurately.',
        weight: 1,
        minScore: 0,
        maxScore: 100,
        sortOrder: 1,
      },
      create: {
        id: IDS.rubricCriterionDraft,
        miniProjectDraftId: IDS.miniProjectDraft,
        capstoneDraftId: null,
        slug: 'correctness',
        label: 'Correctness',
        description:
          'Returned result set answers the stated question accurately.',
        weight: 1,
        minScore: 0,
        maxScore: 100,
        sortOrder: 1,
      },
    }),
    prismaClient.publishedRevision.upsert({
      where: { id: IDS.publishedRevision },
      update: {
        sourceDraftId: IDS.contentDraft,
        publishedByAdminId: IDS.adminUser,
        priorPublishedRevisionId: null,
        publishNotes:
          'Bootstrap baseline revision for local end-to-end schema verification.',
        immutableSnapshotCreated: true,
        publishedAt: PUBLISHED_AT,
        learnerVisibleAt: PUBLISHED_AT,
        cluePenaltyPerUse: -10,
        maxCluesPerItem: 1,
        lessonExamPassThreshold: 70,
        examRetryCapPerPublishedRevision: 3,
        capstoneCompletionThreshold: 80,
      },
      create: {
        id: IDS.publishedRevision,
        sourceDraftId: IDS.contentDraft,
        publishedByAdminId: IDS.adminUser,
        priorPublishedRevisionId: null,
        publishNotes:
          'Bootstrap baseline revision for local end-to-end schema verification.',
        immutableSnapshotCreated: true,
        publishedAt: PUBLISHED_AT,
        learnerVisibleAt: PUBLISHED_AT,
        cluePenaltyPerUse: -10,
        maxCluesPerItem: 1,
        lessonExamPassThreshold: 70,
        examRetryCapPerPublishedRevision: 3,
        capstoneCompletionThreshold: 80,
      },
    }),
    prismaClient.roadmapLevelRevision.upsert({
      where: { id: IDS.roadmapLevelRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceLevelDraftId: IDS.roadmapLevelDraft,
        prerequisiteLevelRevisionId: null,
        slug: 'sql-basics',
        code: 'L1',
        title: 'SQL Basics',
        description: 'Foundational querying concepts for the baseline seed.',
        sortOrder: 1,
      },
      create: {
        id: IDS.roadmapLevelRevision,
        publishedRevisionId: IDS.publishedRevision,
        sourceLevelDraftId: IDS.roadmapLevelDraft,
        prerequisiteLevelRevisionId: null,
        slug: 'sql-basics',
        code: 'L1',
        title: 'SQL Basics',
        description: 'Foundational querying concepts for the baseline seed.',
        sortOrder: 1,
      },
    }),
    prismaClient.lessonRevision.upsert({
      where: { id: IDS.lessonRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceLessonDraftId: IDS.lessonDraft,
        levelRevisionId: IDS.roadmapLevelRevision,
        slug: 'select-from-where',
        title: 'Select, From, Where',
        learningObjectives:
          'Read rows from a table and filter them with a simple predicate.',
        contentMarkdown:
          'Use `SELECT`, `FROM`, and `WHERE` together to answer a focused business question.',
        sortOrder: 1,
      },
      create: {
        id: IDS.lessonRevision,
        publishedRevisionId: IDS.publishedRevision,
        sourceLessonDraftId: IDS.lessonDraft,
        levelRevisionId: IDS.roadmapLevelRevision,
        slug: 'select-from-where',
        title: 'Select, From, Where',
        learningObjectives:
          'Read rows from a table and filter them with a simple predicate.',
        contentMarkdown:
          'Use `SELECT`, `FROM`, and `WHERE` together to answer a focused business question.',
        sortOrder: 1,
      },
    }),
    prismaClient.sandboxDatasetRevision.upsert({
      where: { id: IDS.sandboxDatasetRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceDatasetDraftId: IDS.sandboxDatasetDraft,
        slug: 'customer-orders-baseline',
        name: 'Customer Orders Baseline',
        description:
          'Tiny placeholder dataset used by the baseline assessment and projects.',
        schemaName: 'customer_orders_baseline',
        isReadonlyBaseline: true,
      },
      create: {
        id: IDS.sandboxDatasetRevision,
        publishedRevisionId: IDS.publishedRevision,
        sourceDatasetDraftId: IDS.sandboxDatasetDraft,
        slug: 'customer-orders-baseline',
        name: 'Customer Orders Baseline',
        description:
          'Tiny placeholder dataset used by the baseline assessment and projects.',
        schemaName: 'customer_orders_baseline',
        isReadonlyBaseline: true,
      },
    }),
    prismaClient.assessmentItemRevision.upsert({
      where: { id: IDS.assessmentItemRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceAssessmentDraftId: IDS.assessmentItemDraft,
        lessonRevisionId: IDS.lessonRevision,
        levelRevisionId: null,
        datasetRevisionId: IDS.sandboxDatasetRevision,
        kind: AssessmentKind.LESSON_QUIZ,
        slug: 'filter-paid-orders',
        prompt: 'Write SQL that returns paid orders only.',
        sortOrder: 1,
        passThreshold: 70,
        maxClues: 1,
        cluePenaltyPerUse: -10,
        retryLimit: 3,
        expectedAnswerSql:
          "SELECT * FROM orders WHERE payment_status = 'paid';",
      },
      create: {
        id: IDS.assessmentItemRevision,
        publishedRevisionId: IDS.publishedRevision,
        sourceAssessmentDraftId: IDS.assessmentItemDraft,
        lessonRevisionId: IDS.lessonRevision,
        levelRevisionId: null,
        datasetRevisionId: IDS.sandboxDatasetRevision,
        kind: AssessmentKind.LESSON_QUIZ,
        slug: 'filter-paid-orders',
        prompt: 'Write SQL that returns paid orders only.',
        sortOrder: 1,
        passThreshold: 70,
        maxClues: 1,
        cluePenaltyPerUse: -10,
        retryLimit: 3,
        expectedAnswerSql:
          "SELECT * FROM orders WHERE payment_status = 'paid';",
      },
    }),
    prismaClient.assessmentClueRevision.upsert({
      where: { id: IDS.assessmentClueRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceAssessmentClueDraftId: IDS.assessmentClueDraft,
        assessmentItemRevisionId: IDS.assessmentItemRevision,
        sortOrder: 1,
        clueText: 'Filter on the `payment_status` column.',
        penalty: -10,
      },
      create: {
        id: IDS.assessmentClueRevision,
        publishedRevisionId: IDS.publishedRevision,
        sourceAssessmentClueDraftId: IDS.assessmentClueDraft,
        assessmentItemRevisionId: IDS.assessmentItemRevision,
        sortOrder: 1,
        clueText: 'Filter on the `payment_status` column.',
        penalty: -10,
      },
    }),
    prismaClient.miniProjectRevision.upsert({
      where: { id: IDS.miniProjectRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceMiniProjectDraftId: IDS.miniProjectDraft,
        levelRevisionId: IDS.roadmapLevelRevision,
        datasetRevisionId: IDS.sandboxDatasetRevision,
        slug: 'orders-health-check',
        title: 'Orders Health Check',
        brief:
          'Summarize the current state of the orders table for an operations handoff.',
        passThreshold: 80,
      },
      create: {
        id: IDS.miniProjectRevision,
        publishedRevisionId: IDS.publishedRevision,
        sourceMiniProjectDraftId: IDS.miniProjectDraft,
        levelRevisionId: IDS.roadmapLevelRevision,
        datasetRevisionId: IDS.sandboxDatasetRevision,
        slug: 'orders-health-check',
        title: 'Orders Health Check',
        brief:
          'Summarize the current state of the orders table for an operations handoff.',
        passThreshold: 80,
      },
    }),
    prismaClient.capstoneRevision.upsert({
      where: { id: IDS.capstoneRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceCapstoneDraftId: IDS.capstoneDraft,
        levelRevisionId: IDS.roadmapLevelRevision,
        datasetRevisionId: IDS.sandboxDatasetRevision,
        slug: 'customer-retention-review',
        title: 'Customer Retention Review',
        brief:
          'Prepare a compact retention readout from the baseline customer order data.',
        completionThreshold: 80,
      },
      create: {
        id: IDS.capstoneRevision,
        publishedRevisionId: IDS.publishedRevision,
        sourceCapstoneDraftId: IDS.capstoneDraft,
        levelRevisionId: IDS.roadmapLevelRevision,
        datasetRevisionId: IDS.sandboxDatasetRevision,
        slug: 'customer-retention-review',
        title: 'Customer Retention Review',
        brief:
          'Prepare a compact retention readout from the baseline customer order data.',
        completionThreshold: 80,
      },
    }),
    prismaClient.rubricCriterionRevision.upsert({
      where: { id: IDS.rubricCriterionRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceRubricCriterionDraftId: IDS.rubricCriterionDraft,
        miniProjectRevisionId: IDS.miniProjectRevision,
        capstoneRevisionId: null,
        slug: 'correctness',
        label: 'Correctness',
        description:
          'Returned result set answers the stated question accurately.',
        weight: 1,
        minScore: 0,
        maxScore: 100,
        sortOrder: 1,
      },
      create: {
        id: IDS.rubricCriterionRevision,
        publishedRevisionId: IDS.publishedRevision,
        sourceRubricCriterionDraftId: IDS.rubricCriterionDraft,
        miniProjectRevisionId: IDS.miniProjectRevision,
        capstoneRevisionId: null,
        slug: 'correctness',
        label: 'Correctness',
        description:
          'Returned result set answers the stated question accurately.',
        weight: 1,
        minScore: 0,
        maxScore: 100,
        sortOrder: 1,
      },
    }),
  ]);
}

async function main(): Promise<void> {
  loadEnv();
  await seedMinimalBaseline();

  console.log(
    'Seeded deterministic baseline: 1 admin, 1 draft, 1 published revision, 1 level, 1 lesson, 1 assessment item, 1 clue, 1 dataset snapshot, 1 mini-project, 1 capstone, and 1 rubric criterion.',
  );
}

if (require.main === module) {
  void main()
    .catch((error: unknown) => {
      console.error('Deterministic seed failed.');
      console.error(error);
      process.exitCode = 1;
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
