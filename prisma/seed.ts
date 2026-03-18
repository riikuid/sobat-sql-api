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
  capstoneRubricCriterionDraftCorrectness:
    'c0c0c0c0-c0c0-c0c0-c0c0-c0c0c0c0c0c0',
  capstoneRubricCriterionDraftBusinessFraming:
    'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1',
  capstoneRubricCriterionDraftInterpretation:
    'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2',
  capstoneRubricCriterionDraftCommunication:
    'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3',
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
  capstoneRubricCriterionRevisionCorrectness:
    'd0d0d0d0-d0d0-d0d0-d0d0-d0d0d0d0d0d0',
  capstoneRubricCriterionRevisionBusinessFraming:
    'd1d1d1d1-d1d1-d1d1-d1d1-d1d1d1d1d1d1',
  capstoneRubricCriterionRevisionInterpretation:
    'd2d2d2d2-d2d2-d2d2-d2d2-d2d2d2d2d2d2',
  capstoneRubricCriterionRevisionCommunication:
    'd3d3d3d3-d3d3-d3d3-d3d3-d3d3d3d3d3d3',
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

const CAPSTONE_BLUEPRINT = {
  draftId: IDS.capstoneDraft,
  revisionId: IDS.capstoneRevision,
  levelDraftId: IDS.roadmapLevelDraftL8,
  levelRevisionId: IDS.roadmapLevelRevisionL8,
  datasetDraftId: IDS.sandboxDatasetDraftDataJobMarket,
  datasetRevisionId: IDS.sandboxDatasetRevisionDataJobMarket,
  slug: 'analyst-portfolio-capstone',
  title: 'Analyst Portfolio Capstone',
  brief:
    'Deliver an end-to-end analyst case study with KPI framing, SQL evidence, interpretation, and stakeholder-ready communication.',
  completionThreshold: 80,
} as const;

const MINI_PROJECT_RUBRIC_BLUEPRINT = [
  {
    draftId: IDS.rubricCriterionDraft,
    revisionId: IDS.rubricCriterionRevision,
    miniProjectDraftId: IDS.miniProjectDraft,
    miniProjectRevisionId: IDS.miniProjectRevision,
    capstoneDraftId: null,
    capstoneRevisionId: null,
    slug: 'correctness',
    label: 'Correctness',
    description: 'Returned result set answers the stated question accurately.',
    weight: 1,
    minScore: 0,
    maxScore: 100,
    sortOrder: 1,
  },
] as const;

const CAPSTONE_RUBRIC_BLUEPRINT = [
  {
    draftId: IDS.capstoneRubricCriterionDraftCorrectness,
    revisionId: IDS.capstoneRubricCriterionRevisionCorrectness,
    miniProjectDraftId: null,
    miniProjectRevisionId: null,
    capstoneDraftId: IDS.capstoneDraft,
    capstoneRevisionId: IDS.capstoneRevision,
    slug: 'correctness',
    label: 'Correctness',
    description:
      'SQL logic, joins, filters, and result outputs answer the capstone question accurately and reproducibly.',
    weight: 1,
    minScore: 0,
    maxScore: 100,
    sortOrder: 1,
  },
  {
    draftId: IDS.capstoneRubricCriterionDraftBusinessFraming,
    revisionId: IDS.capstoneRubricCriterionRevisionBusinessFraming,
    miniProjectDraftId: null,
    miniProjectRevisionId: null,
    capstoneDraftId: IDS.capstoneDraft,
    capstoneRevisionId: IDS.capstoneRevision,
    slug: 'business-framing',
    label: 'Business Framing',
    description:
      'Problem framing, KPI definitions, and analytical scope stay tied to a credible stakeholder decision context.',
    weight: 1,
    minScore: 0,
    maxScore: 100,
    sortOrder: 2,
  },
  {
    draftId: IDS.capstoneRubricCriterionDraftInterpretation,
    revisionId: IDS.capstoneRubricCriterionRevisionInterpretation,
    miniProjectDraftId: null,
    miniProjectRevisionId: null,
    capstoneDraftId: IDS.capstoneDraft,
    capstoneRevisionId: IDS.capstoneRevision,
    slug: 'interpretation',
    label: 'Interpretation',
    description:
      'Findings explain what the SQL output means, including assumptions, risks, and reasonable next steps.',
    weight: 1,
    minScore: 0,
    maxScore: 100,
    sortOrder: 3,
  },
  {
    draftId: IDS.capstoneRubricCriterionDraftCommunication,
    revisionId: IDS.capstoneRubricCriterionRevisionCommunication,
    miniProjectDraftId: null,
    miniProjectRevisionId: null,
    capstoneDraftId: IDS.capstoneDraft,
    capstoneRevisionId: IDS.capstoneRevision,
    slug: 'communication',
    label: 'Communication',
    description:
      'The final artifact packages SQL evidence, narrative structure, and recommendations in a stakeholder-ready format.',
    weight: 1,
    minScore: 0,
    maxScore: 100,
    sortOrder: 4,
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

const LEVEL_CURRICULUM_SLICE = [
  {
    levelDraftId: IDS.roadmapLevelDraft,
    levelRevisionId: IDS.roadmapLevelRevision,
    lessons: [
      {
        draftId: IDS.lessonDraft,
        revisionId: IDS.lessonRevision,
        slug: 'select-from-where',
        title: 'Select, From, Where',
        learningObjectives:
          'Read rows from a table and filter them with a simple predicate.',
        contentMarkdown:
          'Use `SELECT`, `FROM`, and `WHERE` together to answer a focused business question.',
        sortOrder: 1,
      },
      {
        draftId: '38383838-3838-3838-3838-383838383838',
        revisionId: '50505050-5050-5050-5050-505050505050',
        slug: 'select-columns-with-aliases',
        title: 'Select Columns and Use Aliases',
        learningObjectives:
          'Pick only needed columns and rename outputs for clearer analyst handoffs.',
        contentMarkdown:
          'Use explicit column lists and `AS` aliases so stakeholders read query output quickly.',
        sortOrder: 2,
      },
      {
        draftId: '39393939-3939-3939-3939-393939393939',
        revisionId: '51515151-5151-5151-5151-515151515151',
        slug: 'handle-null-and-simple-conditions',
        title: 'Handle Nulls and Simple Conditions',
        learningObjectives:
          'Apply `IS NULL`, `IS NOT NULL`, and simple comparisons in practical filters.',
        contentMarkdown:
          'Combine null checks and basic predicates to keep initial KPI reads trustworthy.',
        sortOrder: 3,
      },
    ],
    levelExam: {
      draftId: '62626262-6262-6262-6262-626262626262',
      revisionId: '67676767-6767-6767-6767-676767676767',
      datasetDraftId: IDS.sandboxDatasetDraft,
      datasetRevisionId: IDS.sandboxDatasetRevision,
      slug: 'l1-level-exam-paid-orders-scan',
      prompt:
        'Return paid orders with order_id, customer_id, and payment_status sorted by order_id.',
      sortOrder: 1,
      passThreshold: 70,
      maxClues: 1,
      retryLimit: 3,
      expectedAnswerSql:
        "SELECT order_id, customer_id, payment_status FROM orders WHERE payment_status = 'paid' ORDER BY order_id;",
      clue: {
        draftId: '71717171-7171-7171-7171-717171717171',
        revisionId: '75757575-7575-7575-7575-757575757575',
        sortOrder: 1,
        clueText:
          "Filter rows with `payment_status = 'paid'`, then sort by `order_id`.",
      },
    },
    checkpoint: {
      draftId: IDS.miniProjectDraft,
      revisionId: IDS.miniProjectRevision,
      datasetDraftId: IDS.sandboxDatasetDraft,
      datasetRevisionId: IDS.sandboxDatasetRevision,
      slug: 'orders-health-check',
      title: 'Orders Health Check',
      brief:
        'Summarize the current state of the orders table for an operations handoff.',
      passThreshold: 80,
    },
  },
  {
    levelDraftId: IDS.roadmapLevelDraftL2,
    levelRevisionId: IDS.roadmapLevelRevisionL2,
    lessons: [
      {
        draftId: '40404040-4040-4040-4040-404040404040',
        revisionId: '52525252-5252-5252-5252-525252525252',
        slug: 'and-or-filter-logic',
        title: 'AND and OR Filter Logic',
        learningObjectives:
          'Combine multiple predicates to mirror real business filter requests.',
        contentMarkdown:
          'Group conditions intentionally so mixed `AND` and `OR` logic matches analyst intent.',
        sortOrder: 1,
      },
      {
        draftId: '41414141-4141-4141-4141-414141414141',
        revisionId: '53535353-5353-5353-5353-535353535353',
        slug: 'date-and-range-filters',
        title: 'Date and Range Filters',
        learningObjectives:
          'Use `BETWEEN`, comparison operators, and date windows for recurring reporting cuts.',
        contentMarkdown:
          'Build time-bound and threshold-bound filters that are stable for weekly dashboards.',
        sortOrder: 2,
      },
      {
        draftId: '42424242-4242-4242-4242-424242424242',
        revisionId: '54545454-5454-5454-5454-545454545454',
        slug: 'sorting-and-top-n',
        title: 'Sorting and Top-N Slices',
        learningObjectives:
          'Rank result sets with `ORDER BY` and focus output with `LIMIT`.',
        contentMarkdown:
          'Control ordering rules and tie-breakers before sharing top-line observations.',
        sortOrder: 3,
      },
    ],
    levelExam: {
      draftId: '63636363-6363-6363-6363-636363636363',
      revisionId: '68686868-6868-6868-6868-686868686868',
      datasetDraftId: IDS.sandboxDatasetDraftHr,
      datasetRevisionId: IDS.sandboxDatasetRevisionHr,
      slug: 'l2-level-exam-active-engineering-roster',
      prompt:
        'List active Engineering employees with employee_id, full_name, and hire_date sorted by most recent hire.',
      sortOrder: 1,
      passThreshold: 70,
      maxClues: 1,
      retryLimit: 3,
      expectedAnswerSql:
        "SELECT employee_id, full_name, hire_date FROM employees WHERE employment_status = 'active' AND department = 'Engineering' ORDER BY hire_date DESC;",
      clue: {
        draftId: '72727272-7272-7272-7272-727272727272',
        revisionId: '76767676-7676-7676-7676-767676767676',
        sortOrder: 1,
        clueText:
          'Use both status and department in `WHERE`, then sort `hire_date` descending.',
      },
    },
    checkpoint: {
      draftId: '80808080-8080-8080-8080-808080808080',
      revisionId: '83838383-8383-8383-8383-838383838383',
      datasetDraftId: IDS.sandboxDatasetDraftHr,
      datasetRevisionId: IDS.sandboxDatasetRevisionHr,
      slug: 'hr-attendance-anomaly-checkpoint',
      title: 'HR Attendance Anomaly Checkpoint',
      brief:
        'Create a brief that compares absentee trends by department and tenure band.',
      passThreshold: 80,
    },
  },
  {
    levelDraftId: IDS.roadmapLevelDraftL3,
    levelRevisionId: IDS.roadmapLevelRevisionL3,
    lessons: [
      {
        draftId: '43434343-4343-4343-4343-434343434343',
        revisionId: '56565656-5656-5656-5656-565656565656',
        slug: 'aggregate-functions-core',
        title: 'Aggregate Functions Core',
        learningObjectives:
          'Use `COUNT`, `SUM`, and `AVG` to turn transaction rows into KPIs.',
        contentMarkdown:
          'Start with clean aggregates that line up directly with metric definitions in reporting briefs.',
        sortOrder: 1,
      },
      {
        draftId: '45454545-4545-4545-4545-454545454545',
        revisionId: '57575757-5757-5757-5757-575757575757',
        slug: 'group-by-segment-metrics',
        title: 'Group By Segment Metrics',
        learningObjectives:
          'Break totals into dimensions such as country, department, or channel.',
        contentMarkdown:
          'Use `GROUP BY` to expose segment-level performance instead of only global totals.',
        sortOrder: 2,
      },
      {
        draftId: '46464646-4646-4646-4646-464646464646',
        revisionId: '58585858-5858-5858-5858-585858585858',
        slug: 'having-for-thresholds',
        title: 'HAVING for Threshold Filters',
        learningObjectives:
          'Filter grouped output with `HAVING` to keep only material segments.',
        contentMarkdown:
          'Apply post-aggregation thresholds to avoid noisy segments in stakeholder-facing summaries.',
        sortOrder: 3,
      },
    ],
    levelExam: {
      draftId: '64646464-6464-6464-6464-646464646464',
      revisionId: '69696969-6969-6969-6969-696969696969',
      datasetDraftId: IDS.sandboxDatasetDraftMusicStore,
      datasetRevisionId: IDS.sandboxDatasetRevisionMusicStore,
      slug: 'l3-level-exam-country-revenue-summary',
      prompt:
        'Summarize invoice count and total revenue by billing_country, then keep countries with at least five invoices.',
      sortOrder: 1,
      passThreshold: 70,
      maxClues: 1,
      retryLimit: 3,
      expectedAnswerSql:
        'SELECT billing_country, COUNT(*) AS invoice_count, SUM(total) AS revenue FROM invoices GROUP BY billing_country HAVING COUNT(*) >= 5 ORDER BY revenue DESC;',
      clue: {
        draftId: '73737373-7373-7373-7373-737373737373',
        revisionId: '78787878-7878-7878-7878-787878787878',
        sortOrder: 1,
        clueText:
          'Group by `billing_country`, then apply `HAVING COUNT(*) >= 5`.',
      },
    },
    checkpoint: {
      draftId: '81818181-8181-8181-8181-818181818181',
      revisionId: '84848484-8484-8484-8484-848484848484',
      datasetDraftId: IDS.sandboxDatasetDraftMusicStore,
      datasetRevisionId: IDS.sandboxDatasetRevisionMusicStore,
      slug: 'music-store-segment-revenue-case',
      title: 'Music Store Segment Revenue Case Study',
      brief:
        'Build a compact country and genre revenue snapshot for a monthly commercial review.',
      passThreshold: 80,
    },
  },
  {
    levelDraftId: IDS.roadmapLevelDraftL4,
    levelRevisionId: IDS.roadmapLevelRevisionL4,
    lessons: [
      {
        draftId: '47474747-4747-4747-4747-474747474747',
        revisionId: '59595959-5959-5959-5959-595959595959',
        slug: 'inner-join-patterns',
        title: 'Inner Join Patterns',
        learningObjectives:
          'Combine related tables with explicit join keys and stable aliases.',
        contentMarkdown:
          'Use `INNER JOIN` when you need matched records across entities for core metrics.',
        sortOrder: 1,
      },
      {
        draftId: '48484848-4848-4848-4848-484848484848',
        revisionId: '60606060-6060-6060-6060-606060606060',
        slug: 'left-join-coverage-checks',
        title: 'Left Join Coverage Checks',
        learningObjectives:
          'Use `LEFT JOIN` to surface gaps, missing mappings, and null-side records.',
        contentMarkdown:
          'Preserve the driving table and inspect null joins to spot coverage issues early.',
        sortOrder: 2,
      },
      {
        draftId: '49494949-4949-4949-4949-494949494949',
        revisionId: '61616161-6161-6161-6161-616161616161',
        slug: 'join-grain-and-duplication-control',
        title: 'Join Grain and Duplication Control',
        learningObjectives:
          'Check table grain before joins so counts and totals stay accurate.',
        contentMarkdown:
          'Validate row grain and bridge-table logic to avoid inflated analyst metrics.',
        sortOrder: 3,
      },
    ],
    levelExam: {
      draftId: '65656565-6565-6565-6565-656565656565',
      revisionId: '70707070-7070-7070-7070-707070707070',
      datasetDraftId: IDS.sandboxDatasetDraftDataJobMarket,
      datasetRevisionId: IDS.sandboxDatasetRevisionDataJobMarket,
      slug: 'l4-level-exam-remote-skill-demand-join',
      prompt:
        'Join job postings with skill mappings and rank the most requested skills for remote Data Analyst roles.',
      sortOrder: 1,
      passThreshold: 70,
      maxClues: 1,
      retryLimit: 3,
      expectedAnswerSql:
        "SELECT s.skill_name, COUNT(*) AS posting_count FROM job_postings jp JOIN job_posting_skills jps ON jps.job_posting_id = jp.job_posting_id JOIN skills s ON s.skill_id = jps.skill_id WHERE jp.is_remote = true AND jp.role_family = 'Data Analyst' GROUP BY s.skill_name ORDER BY posting_count DESC;",
      clue: {
        draftId: '74747474-7474-7474-7474-747474747474',
        revisionId: '79797979-7979-7979-7979-797979797979',
        sortOrder: 1,
        clueText:
          'Start from `job_postings`, join through the bridge table, then aggregate by skill.',
      },
    },
    checkpoint: {
      draftId: '82828282-8282-8282-8282-828282828282',
      revisionId: '85858585-8585-8585-8585-858585858585',
      datasetDraftId: IDS.sandboxDatasetDraftDataJobMarket,
      datasetRevisionId: IDS.sandboxDatasetRevisionDataJobMarket,
      slug: 'job-market-skills-demand-case',
      title: 'Job Market Skills Demand Case Study',
      brief:
        'Prepare a case-study style memo on salary and skill demand differences across remote and onsite analyst roles.',
      passThreshold: 80,
    },
  },
  {
    levelDraftId: IDS.roadmapLevelDraftL5,
    levelRevisionId: IDS.roadmapLevelRevisionL5,
    lessons: [
      {
        draftId: '86868686-8686-8686-8686-868686868686',
        revisionId: '8a8a8a8a-8a8a-8a8a-8a8a-8a8a8a8a8a8a',
        slug: 'subquery-benchmarks-for-segments',
        title: 'Subquery Benchmarks for Segments',
        learningObjectives:
          'Use nested queries to compare each segment against a global benchmark.',
        contentMarkdown:
          'Build subqueries that calculate baseline metrics, then filter to segments that materially outperform or underperform.',
        sortOrder: 1,
      },
      {
        draftId: '87878787-8787-8787-8787-878787878787',
        revisionId: '8b8b8b8b-8b8b-8b8b-8b8b-8b8b8b8b8b8b',
        slug: 'correlated-subqueries-for-context',
        title: 'Correlated Subqueries for Context',
        learningObjectives:
          'Apply correlated subqueries when row-level checks depend on related groups.',
        contentMarkdown:
          'Use correlated patterns carefully for analyst checks where each row needs comparison against a scoped peer set.',
        sortOrder: 2,
      },
      {
        draftId: '89898989-8989-8989-8989-898989898989',
        revisionId: '8c8c8c8c-8c8c-8c8c-8c8c-8c8c8c8c8c8c',
        slug: 'cte-pipelines-for-analysis-steps',
        title: 'CTE Pipelines for Analysis Steps',
        learningObjectives:
          'Break multi-step analysis into readable CTE blocks for review and reuse.',
        contentMarkdown:
          'Chain CTEs to stage transformations, support QA checks, and keep analyst reasoning explicit for handoff.',
        sortOrder: 3,
      },
    ],
    levelExam: {
      draftId: '8d8d8d8d-8d8d-8d8d-8d8d-8d8d8d8d8d8d',
      revisionId: '8e8e8e8e-8e8e-8e8e-8e8e-8e8e8e8e8e8e',
      datasetDraftId: IDS.sandboxDatasetDraft,
      datasetRevisionId: IDS.sandboxDatasetRevision,
      slug: 'l5-level-exam-paid-customer-benchmark-cte',
      prompt:
        'Use a CTE and nested benchmark query to return customers whose paid-order count is above the average paid-order count.',
      sortOrder: 1,
      passThreshold: 70,
      maxClues: 1,
      retryLimit: 3,
      expectedAnswerSql:
        "WITH paid_customer_orders AS (SELECT customer_id, COUNT(*) AS paid_order_count FROM orders WHERE payment_status = 'paid' GROUP BY customer_id) SELECT customer_id, paid_order_count FROM paid_customer_orders WHERE paid_order_count > (SELECT AVG(paid_order_count) FROM paid_customer_orders) ORDER BY paid_order_count DESC, customer_id;",
      clue: {
        draftId: '8f8f8f8f-8f8f-8f8f-8f8f-8f8f8f8f8f8f',
        revisionId: '90909090-9090-9090-9090-909090909090',
        sortOrder: 1,
        clueText:
          'Create a paid-orders CTE first, then compare each row against an aggregate from that same CTE.',
      },
    },
    checkpoint: {
      draftId: '91919191-9191-9191-9191-919191919191',
      revisionId: '92929292-9292-9292-9292-929292929292',
      datasetDraftId: IDS.sandboxDatasetDraft,
      datasetRevisionId: IDS.sandboxDatasetRevision,
      slug: 'ecommerce-repeat-customer-cte-case',
      title: 'E-commerce Repeat Customer CTE Case Study',
      brief:
        'Deliver a mini-case that isolates high-repeat paid customers using a staged CTE pipeline and concise analyst commentary.',
      passThreshold: 80,
    },
  },
  {
    levelDraftId: IDS.roadmapLevelDraftL6,
    levelRevisionId: IDS.roadmapLevelRevisionL6,
    lessons: [
      {
        draftId: '93939393-9393-9393-9393-939393939393',
        revisionId: '96969696-9696-9696-9696-969696969696',
        slug: 'window-ranking-for-priority-lists',
        title: 'Window Ranking for Priority Lists',
        learningObjectives:
          'Use `ROW_NUMBER`, `RANK`, and `DENSE_RANK` to produce analyst-ready top lists.',
        contentMarkdown:
          'Partition and order data intentionally so ranking logic is stable across recurring stakeholder requests.',
        sortOrder: 1,
      },
      {
        draftId: '94949494-9494-9494-9494-949494949494',
        revisionId: '97979797-9797-9797-9797-979797979797',
        slug: 'running-metrics-with-window-frames',
        title: 'Running Metrics with Window Frames',
        learningObjectives:
          'Compute running totals and progressive shares with explicit window frames.',
        contentMarkdown:
          'Use cumulative windows to explain momentum and contribution trends in analyst updates.',
        sortOrder: 2,
      },
      {
        draftId: '95959595-9595-9595-9595-959595959595',
        revisionId: '98989898-9898-9898-9898-989898989898',
        slug: 'analyst-query-patterns-with-ctes-and-windows',
        title: 'Analyst Query Patterns with CTEs and Windows',
        learningObjectives:
          'Combine CTE staging with window functions for explainable advanced reporting.',
        contentMarkdown:
          'Build layered queries where CTEs define business logic and windows provide ranked or running metrics.',
        sortOrder: 3,
      },
    ],
    levelExam: {
      draftId: '9a9a9a9a-9a9a-9a9a-9a9a-9a9a9a9a9a9a',
      revisionId: '9b9b9b9b-9b9b-9b9b-9b9b-9b9b9b9b9b9b',
      datasetDraftId: IDS.sandboxDatasetDraftMusicStore,
      datasetRevisionId: IDS.sandboxDatasetRevisionMusicStore,
      slug: 'l6-level-exam-country-revenue-window-ranking',
      prompt:
        'Create a country revenue table and use window functions to rank countries and compute running revenue.',
      sortOrder: 1,
      passThreshold: 70,
      maxClues: 1,
      retryLimit: 3,
      expectedAnswerSql:
        'WITH country_revenue AS (SELECT billing_country, SUM(total) AS revenue FROM invoices GROUP BY billing_country) SELECT billing_country, revenue, DENSE_RANK() OVER (ORDER BY revenue DESC) AS revenue_rank, SUM(revenue) OVER (ORDER BY revenue DESC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_revenue FROM country_revenue ORDER BY revenue_rank, billing_country;',
      clue: {
        draftId: '9c9c9c9c-9c9c-9c9c-9c9c-9c9c9c9c9c9c',
        revisionId: '9d9d9d9d-9d9d-9d9d-9d9d-9d9d9d9d9d9d',
        sortOrder: 1,
        clueText:
          'Aggregate revenue by country first, then apply rank and running-sum windows on the aggregated result.',
      },
    },
    checkpoint: {
      draftId: '9e9e9e9e-9e9e-9e9e-9e9e-9e9e9e9e9e9e',
      revisionId: '9f9f9f9f-9f9f-9f9f-9f9f-9f9f9f9f9f9f',
      datasetDraftId: IDS.sandboxDatasetDraftMusicStore,
      datasetRevisionId: IDS.sandboxDatasetRevisionMusicStore,
      slug: 'music-store-revenue-momentum-checkpoint',
      title: 'Music Store Revenue Momentum Checkpoint',
      brief:
        'Produce a mini-project view that ranks top markets and explains cumulative revenue movement for analyst reporting.',
      passThreshold: 80,
    },
  },
  {
    levelDraftId: IDS.roadmapLevelDraftL7,
    levelRevisionId: IDS.roadmapLevelRevisionL7,
    lessons: [
      {
        draftId: 'a0a0a0a0-a0a0-a0a0-a0a0-a0a0a0a0a0a0',
        revisionId: 'a3a3a3a3-a3a3-a3a3-a3a3-a3a3a3a3a3a3',
        slug: 'data-quality-checks-for-analysts',
        title: 'Data Quality Checks for Analysts',
        learningObjectives:
          'Detect nulls, duplicates, and invalid category values before metric delivery.',
        contentMarkdown:
          'Embed lightweight quality checks in SQL workflows so downstream analysis is defensible.',
        sortOrder: 1,
      },
      {
        draftId: 'a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1',
        revisionId: 'a4a4a4a4-a4a4-a4a4-a4a4-a4a4a4a4a4a4',
        slug: 'query-optimization-basics-for-reporting',
        title: 'Query Optimization Basics for Reporting',
        learningObjectives:
          'Reduce query cost through selective filters, sensible joins, and staged aggregations.',
        contentMarkdown:
          'Apply practical optimization habits that keep recurring dashboards responsive and predictable.',
        sortOrder: 2,
      },
      {
        draftId: 'a2a2a2a2-a2a2-a2a2-a2a2-a2a2a2a2a2a2',
        revisionId: 'a5a5a5a5-a5a5-a5a5-a5a5-a5a5a5a5a5a5',
        slug: 'modeling-awareness-for-metric-trust',
        title: 'Modeling Awareness for Metric Trust',
        learningObjectives:
          'Read table grain and relationship shape to prevent metric distortion.',
        contentMarkdown:
          'Check grain, key paths, and bridge usage so analyst outputs stay accurate across modeled datasets.',
        sortOrder: 3,
      },
    ],
    levelExam: {
      draftId: 'a6a6a6a6-a6a6-a6a6-a6a6-a6a6a6a6a6a6',
      revisionId: 'a7a7a7a7-a7a7-a7a7-a7a7-a7a7a7a7a7a7',
      datasetDraftId: IDS.sandboxDatasetDraftHr,
      datasetRevisionId: IDS.sandboxDatasetRevisionHr,
      slug: 'l7-level-exam-active-employee-duplicate-scan',
      prompt:
        'Flag potential duplicate active employee records by full_name and hire_date, ordered by highest duplicate count.',
      sortOrder: 1,
      passThreshold: 70,
      maxClues: 1,
      retryLimit: 3,
      expectedAnswerSql:
        "SELECT full_name, hire_date, COUNT(*) AS duplicate_rows FROM employees WHERE employment_status = 'active' GROUP BY full_name, hire_date HAVING COUNT(*) > 1 ORDER BY duplicate_rows DESC, full_name;",
      clue: {
        draftId: 'a8a8a8a8-a8a8-a8a8-a8a8-a8a8a8a8a8a8',
        revisionId: 'a9a9a9a9-a9a9-a9a9-a9a9-a9a9a9a9a9a9',
        sortOrder: 1,
        clueText:
          'Filter to active records first, then group by identity fields and keep only groups with counts above one.',
      },
    },
    checkpoint: {
      draftId: 'abababab-abab-abab-abab-abababababab',
      revisionId: 'acacacac-acac-acac-acac-acacacacacac',
      datasetDraftId: IDS.sandboxDatasetDraftHr,
      datasetRevisionId: IDS.sandboxDatasetRevisionHr,
      slug: 'hr-data-quality-and-query-tuning-audit',
      title: 'HR Data Quality and Query Tuning Audit',
      brief:
        'Deliver a short audit case-study with identified quality risks, optimized SQL rewrites, and model-grain notes.',
      passThreshold: 80,
    },
  },
  {
    levelDraftId: IDS.roadmapLevelDraftL8,
    levelRevisionId: IDS.roadmapLevelRevisionL8,
    lessons: [
      {
        draftId: 'adadadad-adad-adad-adad-adadadadadad',
        revisionId: 'b0b0b0b0-b0b0-b0b0-b0b0-b0b0b0b0b0b0',
        slug: 'portfolio-question-scoping-and-metric-contracts',
        title: 'Portfolio Question Scoping and Metric Contracts',
        learningObjectives:
          'Define analyst case-study scope, metric contracts, and audience assumptions.',
        contentMarkdown:
          'Frame portfolio questions with explicit KPI logic so future capstone execution stays focused and testable.',
        sortOrder: 1,
      },
      {
        draftId: 'aeaeaeae-aeae-aeae-aeae-aeaeaeaeaeae',
        revisionId: 'b1b1b1b1-b1b1-b1b1-b1b1-b1b1b1b1b1b1',
        slug: 'analyst-storytelling-with-query-evidence',
        title: 'Analyst Storytelling with Query Evidence',
        learningObjectives:
          'Translate SQL outputs into concise findings, risks, and recommendations.',
        contentMarkdown:
          'Pair reproducible SQL snippets with narrative insights to create stakeholder-ready portfolio artifacts.',
        sortOrder: 2,
      },
      {
        draftId: 'afafafaf-afaf-afaf-afaf-afafafafafaf',
        revisionId: 'b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2',
        slug: 'capstone-prep-analyst-deliverable-packaging',
        title: 'Capstone Prep, Analyst Deliverable Packaging',
        learningObjectives:
          'Package SQL logic, assumptions, and limitations into a capstone-ready analyst bundle.',
        contentMarkdown:
          'Prepare a final project structure that can roll directly into capstone build and portfolio review.',
        sortOrder: 3,
      },
    ],
    levelExam: {
      draftId: 'b3b3b3b3-b3b3-b3b3-b3b3-b3b3b3b3b3b3',
      revisionId: 'b4b4b4b4-b4b4-b4b4-b4b4-b4b4b4b4b4b4',
      datasetDraftId: IDS.sandboxDatasetDraftDataJobMarket,
      datasetRevisionId: IDS.sandboxDatasetRevisionDataJobMarket,
      slug: 'l8-level-exam-remote-analyst-skill-leaderboard',
      prompt:
        'Build a portfolio-style leaderboard that ranks the top five skills separately for remote and onsite Data Analyst postings.',
      sortOrder: 1,
      passThreshold: 70,
      maxClues: 1,
      retryLimit: 3,
      expectedAnswerSql:
        "WITH analyst_postings AS (SELECT job_posting_id, is_remote FROM job_postings WHERE role_family = 'Data Analyst'), skill_demand AS (SELECT ap.is_remote, s.skill_name, COUNT(*) AS demand_count FROM analyst_postings ap JOIN job_posting_skills jps ON jps.job_posting_id = ap.job_posting_id JOIN skills s ON s.skill_id = jps.skill_id GROUP BY ap.is_remote, s.skill_name), ranked_skill_demand AS (SELECT is_remote, skill_name, demand_count, DENSE_RANK() OVER (PARTITION BY is_remote ORDER BY demand_count DESC) AS skill_rank FROM skill_demand) SELECT is_remote, skill_name, demand_count, skill_rank FROM ranked_skill_demand WHERE skill_rank <= 5 ORDER BY is_remote DESC, skill_rank, skill_name;",
      clue: {
        draftId: 'b5b5b5b5-b5b5-b5b5-b5b5-b5b5b5b5b5b5',
        revisionId: 'b6b6b6b6-b6b6-b6b6-b6b6-b6b6b6b6b6b6',
        sortOrder: 1,
        clueText:
          'Start with Data Analyst postings, aggregate skill demand by `is_remote`, then rank each partition with `DENSE_RANK`.',
      },
    },
    checkpoint: {
      draftId: 'b7b7b7b7-b7b7-b7b7-b7b7-b7b7b7b7b7b7',
      revisionId: 'b8b8b8b8-b8b8-b8b8-b8b8-b8b8b8b8b8b8',
      datasetDraftId: IDS.sandboxDatasetDraftDataJobMarket,
      datasetRevisionId: IDS.sandboxDatasetRevisionDataJobMarket,
      slug: 'analyst-portfolio-capstone-brief-checkpoint',
      title: 'Analyst Portfolio Capstone Brief Checkpoint',
      brief:
        'Produce a portfolio-ready case-study brief with final SQL appendix, findings narrative, and explicit capstone next steps.',
      passThreshold: 80,
    },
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
    ...LEVEL_CURRICULUM_SLICE.flatMap((level) =>
      level.lessons.map((lesson) =>
        prismaClient.draftLesson.upsert({
          where: { id: lesson.draftId },
          update: {
            draftId: IDS.contentDraft,
            levelDraftId: level.levelDraftId,
            slug: lesson.slug,
            title: lesson.title,
            learningObjectives: lesson.learningObjectives,
            contentMarkdown: lesson.contentMarkdown,
            sortOrder: lesson.sortOrder,
          },
          create: {
            id: lesson.draftId,
            draftId: IDS.contentDraft,
            levelDraftId: level.levelDraftId,
            slug: lesson.slug,
            title: lesson.title,
            learningObjectives: lesson.learningObjectives,
            contentMarkdown: lesson.contentMarkdown,
            sortOrder: lesson.sortOrder,
          },
        }),
      ),
    ),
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
    ...LEVEL_CURRICULUM_SLICE.map((level) =>
      prismaClient.draftAssessmentItem.upsert({
        where: { id: level.levelExam.draftId },
        update: {
          draftId: IDS.contentDraft,
          lessonDraftId: null,
          levelDraftId: level.levelDraftId,
          datasetDraftId: level.levelExam.datasetDraftId,
          kind: AssessmentKind.LEVEL_EXAM,
          slug: level.levelExam.slug,
          prompt: level.levelExam.prompt,
          sortOrder: level.levelExam.sortOrder,
          passThreshold: level.levelExam.passThreshold,
          maxClues: level.levelExam.maxClues,
          retryLimit: level.levelExam.retryLimit,
          expectedAnswerSql: level.levelExam.expectedAnswerSql,
        },
        create: {
          id: level.levelExam.draftId,
          draftId: IDS.contentDraft,
          lessonDraftId: null,
          levelDraftId: level.levelDraftId,
          datasetDraftId: level.levelExam.datasetDraftId,
          kind: AssessmentKind.LEVEL_EXAM,
          slug: level.levelExam.slug,
          prompt: level.levelExam.prompt,
          sortOrder: level.levelExam.sortOrder,
          passThreshold: level.levelExam.passThreshold,
          maxClues: level.levelExam.maxClues,
          retryLimit: level.levelExam.retryLimit,
          expectedAnswerSql: level.levelExam.expectedAnswerSql,
        },
      }),
    ),
    ...LEVEL_CURRICULUM_SLICE.map((level) =>
      prismaClient.draftAssessmentClue.upsert({
        where: { id: level.levelExam.clue.draftId },
        update: {
          assessmentItemDraftId: level.levelExam.draftId,
          sortOrder: level.levelExam.clue.sortOrder,
          clueText: level.levelExam.clue.clueText,
          penalty: -10,
        },
        create: {
          id: level.levelExam.clue.draftId,
          assessmentItemDraftId: level.levelExam.draftId,
          sortOrder: level.levelExam.clue.sortOrder,
          clueText: level.levelExam.clue.clueText,
          penalty: -10,
        },
      }),
    ),
    ...LEVEL_CURRICULUM_SLICE.map((level) =>
      prismaClient.draftMiniProject.upsert({
        where: { id: level.checkpoint.draftId },
        update: {
          draftId: IDS.contentDraft,
          levelDraftId: level.levelDraftId,
          datasetDraftId: level.checkpoint.datasetDraftId,
          slug: level.checkpoint.slug,
          title: level.checkpoint.title,
          brief: level.checkpoint.brief,
          passThreshold: level.checkpoint.passThreshold,
        },
        create: {
          id: level.checkpoint.draftId,
          draftId: IDS.contentDraft,
          levelDraftId: level.levelDraftId,
          datasetDraftId: level.checkpoint.datasetDraftId,
          slug: level.checkpoint.slug,
          title: level.checkpoint.title,
          brief: level.checkpoint.brief,
          passThreshold: level.checkpoint.passThreshold,
        },
      }),
    ),
    prismaClient.draftCapstone.upsert({
      where: { id: IDS.capstoneDraft },
      update: {
        draftId: IDS.contentDraft,
        levelDraftId: CAPSTONE_BLUEPRINT.levelDraftId,
        datasetDraftId: CAPSTONE_BLUEPRINT.datasetDraftId,
        slug: CAPSTONE_BLUEPRINT.slug,
        title: CAPSTONE_BLUEPRINT.title,
        brief: CAPSTONE_BLUEPRINT.brief,
        completionThreshold: CAPSTONE_BLUEPRINT.completionThreshold,
      },
      create: {
        id: CAPSTONE_BLUEPRINT.draftId,
        draftId: IDS.contentDraft,
        levelDraftId: CAPSTONE_BLUEPRINT.levelDraftId,
        datasetDraftId: CAPSTONE_BLUEPRINT.datasetDraftId,
        slug: CAPSTONE_BLUEPRINT.slug,
        title: CAPSTONE_BLUEPRINT.title,
        brief: CAPSTONE_BLUEPRINT.brief,
        completionThreshold: CAPSTONE_BLUEPRINT.completionThreshold,
      },
    }),
    ...MINI_PROJECT_RUBRIC_BLUEPRINT.map((criterion) =>
      prismaClient.draftRubricCriterion.upsert({
        where: { id: criterion.draftId },
        update: {
          miniProjectDraftId: criterion.miniProjectDraftId,
          capstoneDraftId: criterion.capstoneDraftId,
          slug: criterion.slug,
          label: criterion.label,
          description: criterion.description,
          weight: criterion.weight,
          minScore: criterion.minScore,
          maxScore: criterion.maxScore,
          sortOrder: criterion.sortOrder,
        },
        create: {
          id: criterion.draftId,
          miniProjectDraftId: criterion.miniProjectDraftId,
          capstoneDraftId: criterion.capstoneDraftId,
          slug: criterion.slug,
          label: criterion.label,
          description: criterion.description,
          weight: criterion.weight,
          minScore: criterion.minScore,
          maxScore: criterion.maxScore,
          sortOrder: criterion.sortOrder,
        },
      }),
    ),
    ...CAPSTONE_RUBRIC_BLUEPRINT.map((criterion) =>
      prismaClient.draftRubricCriterion.upsert({
        where: { id: criterion.draftId },
        update: {
          miniProjectDraftId: criterion.miniProjectDraftId,
          capstoneDraftId: criterion.capstoneDraftId,
          slug: criterion.slug,
          label: criterion.label,
          description: criterion.description,
          weight: criterion.weight,
          minScore: criterion.minScore,
          maxScore: criterion.maxScore,
          sortOrder: criterion.sortOrder,
        },
        create: {
          id: criterion.draftId,
          miniProjectDraftId: criterion.miniProjectDraftId,
          capstoneDraftId: criterion.capstoneDraftId,
          slug: criterion.slug,
          label: criterion.label,
          description: criterion.description,
          weight: criterion.weight,
          minScore: criterion.minScore,
          maxScore: criterion.maxScore,
          sortOrder: criterion.sortOrder,
        },
      }),
    ),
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
    ...LEVEL_CURRICULUM_SLICE.flatMap((level) =>
      level.lessons.map((lesson) =>
        prismaClient.lessonRevision.upsert({
          where: { id: lesson.revisionId },
          update: {
            publishedRevisionId: IDS.publishedRevision,
            sourceLessonDraftId: lesson.draftId,
            levelRevisionId: level.levelRevisionId,
            slug: lesson.slug,
            title: lesson.title,
            learningObjectives: lesson.learningObjectives,
            contentMarkdown: lesson.contentMarkdown,
            sortOrder: lesson.sortOrder,
          },
          create: {
            id: lesson.revisionId,
            publishedRevisionId: IDS.publishedRevision,
            sourceLessonDraftId: lesson.draftId,
            levelRevisionId: level.levelRevisionId,
            slug: lesson.slug,
            title: lesson.title,
            learningObjectives: lesson.learningObjectives,
            contentMarkdown: lesson.contentMarkdown,
            sortOrder: lesson.sortOrder,
          },
        }),
      ),
    ),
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
    ...LEVEL_CURRICULUM_SLICE.map((level) =>
      prismaClient.assessmentItemRevision.upsert({
        where: { id: level.levelExam.revisionId },
        update: {
          publishedRevisionId: IDS.publishedRevision,
          sourceAssessmentDraftId: level.levelExam.draftId,
          lessonRevisionId: null,
          levelRevisionId: level.levelRevisionId,
          datasetRevisionId: level.levelExam.datasetRevisionId,
          kind: AssessmentKind.LEVEL_EXAM,
          slug: level.levelExam.slug,
          prompt: level.levelExam.prompt,
          sortOrder: level.levelExam.sortOrder,
          passThreshold: level.levelExam.passThreshold,
          maxClues: level.levelExam.maxClues,
          cluePenaltyPerUse: -10,
          retryLimit: level.levelExam.retryLimit,
          expectedAnswerSql: level.levelExam.expectedAnswerSql,
        },
        create: {
          id: level.levelExam.revisionId,
          publishedRevisionId: IDS.publishedRevision,
          sourceAssessmentDraftId: level.levelExam.draftId,
          lessonRevisionId: null,
          levelRevisionId: level.levelRevisionId,
          datasetRevisionId: level.levelExam.datasetRevisionId,
          kind: AssessmentKind.LEVEL_EXAM,
          slug: level.levelExam.slug,
          prompt: level.levelExam.prompt,
          sortOrder: level.levelExam.sortOrder,
          passThreshold: level.levelExam.passThreshold,
          maxClues: level.levelExam.maxClues,
          cluePenaltyPerUse: -10,
          retryLimit: level.levelExam.retryLimit,
          expectedAnswerSql: level.levelExam.expectedAnswerSql,
        },
      }),
    ),
    ...LEVEL_CURRICULUM_SLICE.map((level) =>
      prismaClient.assessmentClueRevision.upsert({
        where: { id: level.levelExam.clue.revisionId },
        update: {
          publishedRevisionId: IDS.publishedRevision,
          sourceAssessmentClueDraftId: level.levelExam.clue.draftId,
          assessmentItemRevisionId: level.levelExam.revisionId,
          sortOrder: level.levelExam.clue.sortOrder,
          clueText: level.levelExam.clue.clueText,
          penalty: -10,
        },
        create: {
          id: level.levelExam.clue.revisionId,
          publishedRevisionId: IDS.publishedRevision,
          sourceAssessmentClueDraftId: level.levelExam.clue.draftId,
          assessmentItemRevisionId: level.levelExam.revisionId,
          sortOrder: level.levelExam.clue.sortOrder,
          clueText: level.levelExam.clue.clueText,
          penalty: -10,
        },
      }),
    ),
    ...LEVEL_CURRICULUM_SLICE.map((level) =>
      prismaClient.miniProjectRevision.upsert({
        where: { id: level.checkpoint.revisionId },
        update: {
          publishedRevisionId: IDS.publishedRevision,
          sourceMiniProjectDraftId: level.checkpoint.draftId,
          levelRevisionId: level.levelRevisionId,
          datasetRevisionId: level.checkpoint.datasetRevisionId,
          slug: level.checkpoint.slug,
          title: level.checkpoint.title,
          brief: level.checkpoint.brief,
          passThreshold: level.checkpoint.passThreshold,
        },
        create: {
          id: level.checkpoint.revisionId,
          publishedRevisionId: IDS.publishedRevision,
          sourceMiniProjectDraftId: level.checkpoint.draftId,
          levelRevisionId: level.levelRevisionId,
          datasetRevisionId: level.checkpoint.datasetRevisionId,
          slug: level.checkpoint.slug,
          title: level.checkpoint.title,
          brief: level.checkpoint.brief,
          passThreshold: level.checkpoint.passThreshold,
        },
      }),
    ),
    prismaClient.capstoneRevision.upsert({
      where: { id: IDS.capstoneRevision },
      update: {
        publishedRevisionId: IDS.publishedRevision,
        sourceCapstoneDraftId: IDS.capstoneDraft,
        levelRevisionId: CAPSTONE_BLUEPRINT.levelRevisionId,
        datasetRevisionId: CAPSTONE_BLUEPRINT.datasetRevisionId,
        slug: CAPSTONE_BLUEPRINT.slug,
        title: CAPSTONE_BLUEPRINT.title,
        brief: CAPSTONE_BLUEPRINT.brief,
        completionThreshold: CAPSTONE_BLUEPRINT.completionThreshold,
      },
      create: {
        id: CAPSTONE_BLUEPRINT.revisionId,
        publishedRevisionId: IDS.publishedRevision,
        sourceCapstoneDraftId: IDS.capstoneDraft,
        levelRevisionId: CAPSTONE_BLUEPRINT.levelRevisionId,
        datasetRevisionId: CAPSTONE_BLUEPRINT.datasetRevisionId,
        slug: CAPSTONE_BLUEPRINT.slug,
        title: CAPSTONE_BLUEPRINT.title,
        brief: CAPSTONE_BLUEPRINT.brief,
        completionThreshold: CAPSTONE_BLUEPRINT.completionThreshold,
      },
    }),
    ...MINI_PROJECT_RUBRIC_BLUEPRINT.map((criterion) =>
      prismaClient.rubricCriterionRevision.upsert({
        where: { id: criterion.revisionId },
        update: {
          publishedRevisionId: IDS.publishedRevision,
          sourceRubricCriterionDraftId: criterion.draftId,
          miniProjectRevisionId: criterion.miniProjectRevisionId,
          capstoneRevisionId: criterion.capstoneRevisionId,
          slug: criterion.slug,
          label: criterion.label,
          description: criterion.description,
          weight: criterion.weight,
          minScore: criterion.minScore,
          maxScore: criterion.maxScore,
          sortOrder: criterion.sortOrder,
        },
        create: {
          id: criterion.revisionId,
          publishedRevisionId: IDS.publishedRevision,
          sourceRubricCriterionDraftId: criterion.draftId,
          miniProjectRevisionId: criterion.miniProjectRevisionId,
          capstoneRevisionId: criterion.capstoneRevisionId,
          slug: criterion.slug,
          label: criterion.label,
          description: criterion.description,
          weight: criterion.weight,
          minScore: criterion.minScore,
          maxScore: criterion.maxScore,
          sortOrder: criterion.sortOrder,
        },
      }),
    ),
    ...CAPSTONE_RUBRIC_BLUEPRINT.map((criterion) =>
      prismaClient.rubricCriterionRevision.upsert({
        where: { id: criterion.revisionId },
        update: {
          publishedRevisionId: IDS.publishedRevision,
          sourceRubricCriterionDraftId: criterion.draftId,
          miniProjectRevisionId: criterion.miniProjectRevisionId,
          capstoneRevisionId: criterion.capstoneRevisionId,
          slug: criterion.slug,
          label: criterion.label,
          description: criterion.description,
          weight: criterion.weight,
          minScore: criterion.minScore,
          maxScore: criterion.maxScore,
          sortOrder: criterion.sortOrder,
        },
        create: {
          id: criterion.revisionId,
          publishedRevisionId: IDS.publishedRevision,
          sourceRubricCriterionDraftId: criterion.draftId,
          miniProjectRevisionId: criterion.miniProjectRevisionId,
          capstoneRevisionId: criterion.capstoneRevisionId,
          slug: criterion.slug,
          label: criterion.label,
          description: criterion.description,
          weight: criterion.weight,
          minScore: criterion.minScore,
          maxScore: criterion.maxScore,
          sortOrder: criterion.sortOrder,
        },
      }),
    ),
  ]);
}

async function main(): Promise<void> {
  loadEnv();
  await seedMinimalBaseline();

  console.log(
    'Seeded deterministic baseline: 1 admin, 1 draft, 1 published revision, 8 roadmap levels, 24 lessons, 9 assessment items, 9 clues, 4 dataset snapshots, 8 mini-projects, 1 capstone, and 5 rubric criteria.',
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
