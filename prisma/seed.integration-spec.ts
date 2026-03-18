import { PrismaClient } from '@prisma/client';

import { IDS, seedMinimalBaseline } from './seed';

describe('seedMinimalBaseline integration', () => {
  const prisma = new PrismaClient();

  beforeEach(async () => {
    await seedMinimalBaseline(prisma);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('seeds the final L8 capstone with the required rubric dimensions', async () => {
    const draftCapstone = await prisma.draftCapstone.findUniqueOrThrow({
      where: { id: IDS.capstoneDraft },
      include: {
        levelDraft: true,
        datasetDraft: true,
        rubricCriteria: {
          orderBy: { sortOrder: 'asc' },
        },
      },
    });
    const revisionCapstone = await prisma.capstoneRevision.findUniqueOrThrow({
      where: { id: IDS.capstoneRevision },
      include: {
        levelRevision: true,
        datasetRevision: true,
        rubricCriteria: {
          orderBy: { sortOrder: 'asc' },
        },
      },
    });

    expect(draftCapstone.levelDraft.code).toBe('L8');
    expect(draftCapstone.datasetDraft?.slug).toBe('data-job-market-baseline');
    expect(draftCapstone.slug).toBe('analyst-portfolio-capstone');
    expect(
      draftCapstone.rubricCriteria.map((criterion) => criterion.slug),
    ).toEqual([
      'correctness',
      'business-framing',
      'interpretation',
      'communication',
    ]);
    expect(
      draftCapstone.rubricCriteria.every(
        (criterion) => criterion.miniProjectDraftId === null,
      ),
    ).toBe(true);
    expect(
      draftCapstone.rubricCriteria.every(
        (criterion) => criterion.capstoneDraftId === IDS.capstoneDraft,
      ),
    ).toBe(true);

    expect(revisionCapstone.levelRevision.code).toBe('L8');
    expect(revisionCapstone.datasetRevision?.slug).toBe(
      'data-job-market-baseline',
    );
    expect(revisionCapstone.slug).toBe('analyst-portfolio-capstone');
    expect(
      revisionCapstone.rubricCriteria.map((criterion) => criterion.slug),
    ).toEqual([
      'correctness',
      'business-framing',
      'interpretation',
      'communication',
    ]);
    expect(
      revisionCapstone.rubricCriteria.every(
        (criterion) => criterion.miniProjectRevisionId === null,
      ),
    ).toBe(true);
    expect(
      revisionCapstone.rubricCriteria.every(
        (criterion) => criterion.capstoneRevisionId === IDS.capstoneRevision,
      ),
    ).toBe(true);
  });

  it('seeds roadmap levels in order with a complete prerequisite chain', async () => {
    const expectedCodes = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8'];
    const draftLevels = await prisma.draftRoadmapLevel.findMany({
      where: { draftId: IDS.contentDraft },
      orderBy: { sortOrder: 'asc' },
      select: {
        id: true,
        code: true,
        sortOrder: true,
        prerequisiteLevelId: true,
      },
    });
    const revisionLevels = await prisma.roadmapLevelRevision.findMany({
      where: { publishedRevisionId: IDS.publishedRevision },
      orderBy: { sortOrder: 'asc' },
      select: {
        id: true,
        code: true,
        sortOrder: true,
        prerequisiteLevelRevisionId: true,
      },
    });

    expect(draftLevels.map((level) => level.code)).toEqual(expectedCodes);
    expect(draftLevels.map((level) => level.sortOrder)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8,
    ]);
    expect(draftLevels[0]?.prerequisiteLevelId).toBeNull();
    for (let index = 1; index < draftLevels.length; index += 1) {
      expect(draftLevels[index]?.prerequisiteLevelId).toBe(
        draftLevels[index - 1]?.id,
      );
    }

    expect(revisionLevels.map((level) => level.code)).toEqual(expectedCodes);
    expect(revisionLevels.map((level) => level.sortOrder)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8,
    ]);
    expect(revisionLevels[0]?.prerequisiteLevelRevisionId).toBeNull();
    for (let index = 1; index < revisionLevels.length; index += 1) {
      expect(revisionLevels[index]?.prerequisiteLevelRevisionId).toBe(
        revisionLevels[index - 1]?.id,
      );
    }

    const levelsById = new Map(
      revisionLevels.map((level) => [level.id, level] as const),
    );
    const visitedCodes: string[] = [];
    let currentLevel: (typeof revisionLevels)[number] | null =
      revisionLevels[revisionLevels.length - 1] ?? null;

    while (currentLevel != null) {
      visitedCodes.push(currentLevel.code);
      currentLevel =
        currentLevel.prerequisiteLevelRevisionId == null
          ? null
          : (levelsById.get(currentLevel.prerequisiteLevelRevisionId) ?? null);
    }

    expect(visitedCodes).toEqual([...expectedCodes].reverse());
  });
});
