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
  roadmapLevelDraftL2: '16161616-1616-1616-1616-161616161616',
  roadmapLevelDraftL3: '17171717-1717-1717-1717-171717171717',
  roadmapLevelDraftL4: '18181818-1818-1818-1818-181818181818',
  roadmapLevelDraftL5: '19191919-1919-1919-1919-191919191919',
  roadmapLevelDraftL6: '20202020-2020-2020-2020-202020202020',
  roadmapLevelDraftL7: '21212121-2121-2121-2121-212121212121',
  roadmapLevelDraftL8: '23232323-2323-2323-2323-232323232323',
  lessonDraft: '44444444-4444-4444-4444-444444444444',
  assessmentItemDraft: '55555555-5555-5555-5555-555555555555',
  assessmentClueDraft: '66666666-6666-6666-6666-666666666666',
  sandboxDatasetDraft: '77777777-7777-7777-7777-777777777777',
  sandboxDatasetDraftHr: '31313131-3131-3131-3131-313131313131',
  sandboxDatasetDraftMusicStore: '32323232-3232-3232-3232-323232323232',
  sandboxDatasetDraftDataJobMarket: '34343434-3434-3434-3434-343434343434',
  miniProjectDraft: '88888888-8888-8888-8888-888888888888',
  capstoneDraft: '99999999-9999-9999-9999-999999999999',
  rubricCriterionDraft: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  publishedRevision: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
  roadmapLevelRevision: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
  roadmapLevelRevisionL2: '24242424-2424-2424-2424-242424242424',
  roadmapLevelRevisionL3: '25252525-2525-2525-2525-252525252525',
  roadmapLevelRevisionL4: '26262626-2626-2626-2626-262626262626',
  roadmapLevelRevisionL5: '27272727-2727-2727-2727-272727272727',
  roadmapLevelRevisionL6: '28282828-2828-2828-2828-282828282828',
  roadmapLevelRevisionL7: '29292929-2929-2929-2929-292929292929',
  roadmapLevelRevisionL8: '30303030-3030-3030-3030-303030303030',
  lessonRevision: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
  assessmentItemRevision: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
  assessmentClueRevision: 'ffffffff-ffff-ffff-ffff-ffffffffffff',
  sandboxDatasetRevision: '12121212-1212-1212-1212-121212121212',
  sandboxDatasetRevisionHr: '35353535-3535-3535-3535-353535353535',
  sandboxDatasetRevisionMusicStore: '36363636-3636-3636-3636-363636363636',
  sandboxDatasetRevisionDataJobMarket: '37373737-3737-3737-3737-373737373737',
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

const ROADMAP_LEVEL_SCAFFOLD = [
  {
    draftId: IDS.roadmapLevelDraft,
    revisionId: IDS.roadmapLevelRevision,
    prerequisiteDraftId: null,
    prerequisiteRevisionId: null,
    slug: 'sql-foundations',
    code: 'L1',
    title: 'SQL Foundations',
    description:
      'Build confidence with SELECT, FROM, WHERE, and core result interpretation.',
    sortOrder: 1,
  },
  {
    draftId: IDS.roadmapLevelDraftL2,
    revisionId: IDS.roadmapLevelRevisionL2,
    prerequisiteDraftId: IDS.roadmapLevelDraft,
    prerequisiteRevisionId: IDS.roadmapLevelRevision,
    slug: 'filtering-and-sorting',
    code: 'L2',
    title: 'Filtering and Sorting',
    description:
      'Practice conditional filtering, ordering, and query readability for business questions.',
    sortOrder: 2,
  },
  {
    draftId: IDS.roadmapLevelDraftL3,
    revisionId: IDS.roadmapLevelRevisionL3,
    prerequisiteDraftId: IDS.roadmapLevelDraftL2,
    prerequisiteRevisionId: IDS.roadmapLevelRevisionL2,
    slug: 'aggregation-and-grouping',
    code: 'L3',
    title: 'Aggregation and Grouping',
    description:
      'Summarize metrics with aggregate functions, GROUP BY, and HAVING filters.',
    sortOrder: 3,
  },
  {
    draftId: IDS.roadmapLevelDraftL4,
    revisionId: IDS.roadmapLevelRevisionL4,
    prerequisiteDraftId: IDS.roadmapLevelDraftL3,
    prerequisiteRevisionId: IDS.roadmapLevelRevisionL3,
    slug: 'joins-and-relational-thinking',
    code: 'L4',
    title: 'Joins and Relational Thinking',
    description:
      'Connect multi-table datasets with join patterns and relationship reasoning.',
    sortOrder: 4,
  },
  {
    draftId: IDS.roadmapLevelDraftL5,
    revisionId: IDS.roadmapLevelRevisionL5,
    prerequisiteDraftId: IDS.roadmapLevelDraftL4,
    prerequisiteRevisionId: IDS.roadmapLevelRevisionL4,
    slug: 'subqueries-and-ctes',
    code: 'L5',
    title: 'Subqueries and CTEs',
    description:
      'Structure multi-step analysis using nested queries and common table expressions.',
    sortOrder: 5,
  },
  {
    draftId: IDS.roadmapLevelDraftL6,
    revisionId: IDS.roadmapLevelRevisionL6,
    prerequisiteDraftId: IDS.roadmapLevelDraftL5,
    prerequisiteRevisionId: IDS.roadmapLevelRevisionL5,
    slug: 'window-functions-and-analyst-querying',
    code: 'L6',
    title: 'Window Functions and Analyst Querying',
    description:
      'Use ranking, running metrics, and partitioned analytics for advanced reporting.',
    sortOrder: 6,
  },
  {
    draftId: IDS.roadmapLevelDraftL7,
    revisionId: IDS.roadmapLevelRevisionL7,
    prerequisiteDraftId: IDS.roadmapLevelDraftL6,
    prerequisiteRevisionId: IDS.roadmapLevelRevisionL6,
    slug: 'data-quality-optimization-and-modeling-awareness',
    code: 'L7',
    title: 'Data Quality, Optimization, and Modeling Awareness',
    description:
      'Spot quality issues, tune query patterns, and read schemas with modeling context.',
    sortOrder: 7,
  },
  {
    draftId: IDS.roadmapLevelDraftL8,
    revisionId: IDS.roadmapLevelRevisionL8,
    prerequisiteDraftId: IDS.roadmapLevelDraftL7,
    prerequisiteRevisionId: IDS.roadmapLevelRevisionL7,
    slug: 'analyst-portfolio-projects',
    code: 'L8',
    title: 'Analyst Portfolio Projects',
    description:
      'Deliver analyst-style case studies and a final capstone-ready portfolio narrative.',
    sortOrder: 8,
  },
] as const;

const DATASET_BACKBONE = [
  {
    draftId: IDS.sandboxDatasetDraft,
    revisionId: IDS.sandboxDatasetRevision,
    slug: 'ecommerce-orders-baseline',
    name: 'E-commerce Orders Baseline',
    description:
      'Read-only e-commerce orders, customers, products, and payments for foundational analytics.',
    schemaName: 'ecommerce_orders_baseline',
    isReadonlyBaseline: true,
  },
  {
    draftId: IDS.sandboxDatasetDraftHr,
    revisionId: IDS.sandboxDatasetRevisionHr,
    slug: 'hr-workforce-baseline',
    name: 'HR Workforce Baseline',
    description:
      'Employee, department, attendance, and compensation snapshots for HR-focused exercises.',
    schemaName: 'hr_workforce_baseline',
    isReadonlyBaseline: true,
  },
  {
    draftId: IDS.sandboxDatasetDraftMusicStore,
    revisionId: IDS.sandboxDatasetRevisionMusicStore,
    slug: 'music-store-baseline',
    name: 'Music Store Baseline',
    description:
      'Music store catalog and transaction data for join-heavy and customer behavior analysis.',
    schemaName: 'music_store_baseline',
    isReadonlyBaseline: true,
  },
  {
    draftId: IDS.sandboxDatasetDraftDataJobMarket,
    revisionId: IDS.sandboxDatasetRevisionDataJobMarket,
    slug: 'data-job-market-baseline',
    name: 'Data Job Market Baseline',
    description:
      'Job postings, required skills, and salary benchmarks for analyst portfolio projects.',
    schemaName: 'data_job_market_baseline',
    isReadonlyBaseline: true,
  },
] as const;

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
    ...ROADMAP_LEVEL_SCAFFOLD.map((level) =>
      prismaClient.draftRoadmapLevel.upsert({
        where: { id: level.draftId },
        update: {
          draftId: IDS.contentDraft,
          prerequisiteLevelId: level.prerequisiteDraftId,
          slug: level.slug,
          code: level.code,
          title: level.title,
          description: level.description,
          sortOrder: level.sortOrder,
        },
        create: {
          id: level.draftId,
          draftId: IDS.contentDraft,
          prerequisiteLevelId: level.prerequisiteDraftId,
          slug: level.slug,
          code: level.code,
          title: level.title,
          description: level.description,
          sortOrder: level.sortOrder,
        },
      }),
    ),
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
    ...DATASET_BACKBONE.map((dataset) =>
      prismaClient.draftSandboxDataset.upsert({
        where: { id: dataset.draftId },
        update: {
          draftId: IDS.contentDraft,
          slug: dataset.slug,
          name: dataset.name,
          description: dataset.description,
          schemaName: dataset.schemaName,
          isReadonlyBaseline: dataset.isReadonlyBaseline,
        },
        create: {
          id: dataset.draftId,
          draftId: IDS.contentDraft,
          slug: dataset.slug,
          name: dataset.name,
          description: dataset.description,
          schemaName: dataset.schemaName,
          isReadonlyBaseline: dataset.isReadonlyBaseline,
        },
      }),
    ),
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
    ...ROADMAP_LEVEL_SCAFFOLD.map((level) =>
      prismaClient.roadmapLevelRevision.upsert({
        where: { id: level.revisionId },
        update: {
          publishedRevisionId: IDS.publishedRevision,
          sourceLevelDraftId: level.draftId,
          prerequisiteLevelRevisionId: level.prerequisiteRevisionId,
          slug: level.slug,
          code: level.code,
          title: level.title,
          description: level.description,
          sortOrder: level.sortOrder,
        },
        create: {
          id: level.revisionId,
          publishedRevisionId: IDS.publishedRevision,
          sourceLevelDraftId: level.draftId,
          prerequisiteLevelRevisionId: level.prerequisiteRevisionId,
          slug: level.slug,
          code: level.code,
          title: level.title,
          description: level.description,
          sortOrder: level.sortOrder,
        },
      }),
    ),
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
    ...DATASET_BACKBONE.map((dataset) =>
      prismaClient.sandboxDatasetRevision.upsert({
        where: { id: dataset.revisionId },
        update: {
          publishedRevisionId: IDS.publishedRevision,
          sourceDatasetDraftId: dataset.draftId,
          slug: dataset.slug,
          name: dataset.name,
          description: dataset.description,
          schemaName: dataset.schemaName,
          isReadonlyBaseline: dataset.isReadonlyBaseline,
        },
        create: {
          id: dataset.revisionId,
          publishedRevisionId: IDS.publishedRevision,
          sourceDatasetDraftId: dataset.draftId,
          slug: dataset.slug,
          name: dataset.name,
          description: dataset.description,
          schemaName: dataset.schemaName,
          isReadonlyBaseline: dataset.isReadonlyBaseline,
        },
      }),
    ),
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
    'Seeded deterministic baseline: 1 admin, 1 draft, 1 published revision, 8 roadmap levels, 1 lesson, 1 assessment item, 1 clue, 4 dataset snapshots, 1 mini-project, 1 capstone, and 1 rubric criterion.',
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
