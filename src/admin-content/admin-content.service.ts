import { Injectable } from '@nestjs/common';
import {
  type ContentDraft,
  DraftStatus,
  type DraftAssessmentClue,
  type DraftAssessmentItem,
  type DraftRubricCriterion,
  type DraftSandboxDataset,
  type PublishedRevision,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { PublishedRevisionStore } from '../publish/published-revision.store';

export interface AdminPublishedRevisionSummary {
  id: string;
  priorPublishedRevisionId: string | null;
  publishNotes: string | null;
  immutableSnapshotCreated: boolean;
  publishedAt: Date;
  learnerVisibleAt: Date;
}

export interface AdminDraftCounts {
  roadmapLevels: number;
  lessons: number;
  assessmentItems: number;
  datasets: number;
  miniProjects: number;
  capstones: number;
}

export interface AdminDraftRootSummary {
  id: string;
  slug: string;
  title: string;
  status: DraftStatus;
  notes: string | null;
  createdByAdminId: string;
  updatedByAdminId: string;
  createdAt: Date;
  updatedAt: Date;
  counts: AdminDraftCounts;
  latestPublishedRevision: AdminPublishedRevisionSummary | null;
}

export interface AdminDraftAssessmentCluePreview {
  id: string;
  sortOrder: number;
  clueText: string;
  penalty: number;
}

export interface AdminDraftAssessmentItemPreview {
  id: string;
  lessonDraftId: string | null;
  levelDraftId: string | null;
  datasetDraftId: string | null;
  kind: DraftAssessmentItem['kind'];
  slug: string;
  prompt: string;
  sortOrder: number;
  passThreshold: number;
  maxClues: number;
  retryLimit: number | null;
  expectedAnswerSql: string | null;
  clues: AdminDraftAssessmentCluePreview[];
}

export interface AdminDraftLessonPreview {
  id: string;
  slug: string;
  title: string;
  learningObjectives: string | null;
  contentMarkdown: string | null;
  sortOrder: number;
  assessmentItems: AdminDraftAssessmentItemPreview[];
}

export interface AdminDraftRubricCriterionPreview {
  id: string;
  slug: string;
  label: string;
  description: string | null;
  weight: number;
  minScore: number;
  maxScore: number;
  sortOrder: number;
}

export interface AdminDraftMiniProjectPreview {
  id: string;
  datasetDraftId: string | null;
  slug: string;
  title: string;
  brief: string;
  passThreshold: number | null;
  rubricCriteria: AdminDraftRubricCriterionPreview[];
}

export interface AdminDraftCapstonePreview {
  id: string;
  datasetDraftId: string | null;
  slug: string;
  title: string;
  brief: string;
  completionThreshold: number;
  rubricCriteria: AdminDraftRubricCriterionPreview[];
}

export interface AdminDraftSandboxDatasetPreview {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  schemaName: string | null;
  isReadonlyBaseline: boolean;
}

export interface AdminDraftRoadmapLevelPreview {
  id: string;
  prerequisiteLevelId: string | null;
  slug: string;
  code: string;
  title: string;
  description: string | null;
  sortOrder: number;
  lessons: AdminDraftLessonPreview[];
  assessmentItems: AdminDraftAssessmentItemPreview[];
  miniProjects: AdminDraftMiniProjectPreview[];
  capstones: AdminDraftCapstonePreview[];
}

export interface AdminDraftPreview extends AdminDraftRootSummary {
  datasets: AdminDraftSandboxDatasetPreview[];
  roadmapLevels: AdminDraftRoadmapLevelPreview[];
}

export interface PublishDraftRevisionInput {
  draftId: string;
  publishedByAdminId: string;
  publishNotes?: string;
  publishedAt?: Date;
  learnerVisibleAt?: Date;
}

type DraftWithLatestPublishedRevision = ContentDraft & {
  publishedRevisions: PublishedRevision[];
};

@Injectable()
export class AdminContentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly publishedRevisionStore: PublishedRevisionStore,
  ) {}

  async listCurrentDraftRoots(): Promise<AdminDraftRootSummary[]> {
    const draftRoots = await this.prisma.contentDraft.findMany({
      where: { status: DraftStatus.ACTIVE },
      orderBy: [{ updatedAt: 'desc' }, { createdAt: 'asc' }],
      include: {
        publishedRevisions: {
          orderBy: [
            { publishedAt: 'desc' },
            { learnerVisibleAt: 'desc' },
            { id: 'desc' },
          ],
          take: 1,
        },
        _count: {
          select: {
            roadmapLevels: true,
            lessons: true,
            assessmentItems: true,
            datasets: true,
            miniProjects: true,
            capstones: true,
          },
        },
      },
    });

    return draftRoots.map((draftRoot) =>
      this.createDraftRootSummary(draftRoot, draftRoot._count),
    );
  }

  async getDraftPreview(draftId: string): Promise<AdminDraftPreview> {
    const [
      draft,
      roadmapLevels,
      lessons,
      datasets,
      assessmentItems,
      miniProjects,
      capstones,
    ] = await Promise.all([
      this.prisma.contentDraft.findUniqueOrThrow({
        where: { id: draftId },
        include: {
          publishedRevisions: {
            orderBy: [
              { publishedAt: 'desc' },
              { learnerVisibleAt: 'desc' },
              { id: 'desc' },
            ],
            take: 1,
          },
        },
      }),
      this.prisma.draftRoadmapLevel.findMany({
        where: { draftId },
        orderBy: [{ sortOrder: 'asc' }, { slug: 'asc' }],
      }),
      this.prisma.draftLesson.findMany({
        where: { draftId },
        orderBy: [{ sortOrder: 'asc' }, { slug: 'asc' }],
      }),
      this.prisma.draftSandboxDataset.findMany({
        where: { draftId },
        orderBy: [{ slug: 'asc' }],
      }),
      this.prisma.draftAssessmentItem.findMany({
        where: { draftId },
        orderBy: [{ sortOrder: 'asc' }, { slug: 'asc' }],
      }),
      this.prisma.draftMiniProject.findMany({
        where: { draftId },
        orderBy: [{ slug: 'asc' }],
      }),
      this.prisma.draftCapstone.findMany({
        where: { draftId },
        orderBy: [{ slug: 'asc' }],
      }),
    ]);

    const [clues, rubricCriteria] = await Promise.all([
      assessmentItems.length === 0
        ? Promise.resolve<DraftAssessmentClue[]>([])
        : this.prisma.draftAssessmentClue.findMany({
            where: {
              assessmentItemDraftId: {
                in: assessmentItems.map((assessmentItem) => assessmentItem.id),
              },
            },
            orderBy: [{ assessmentItemDraftId: 'asc' }, { sortOrder: 'asc' }],
          }),
      miniProjects.length === 0 && capstones.length === 0
        ? Promise.resolve<DraftRubricCriterion[]>([])
        : this.prisma.draftRubricCriterion.findMany({
            where: {
              OR: [
                {
                  miniProjectDraftId: {
                    in: miniProjects.map((miniProject) => miniProject.id),
                  },
                },
                {
                  capstoneDraftId: {
                    in: capstones.map((capstone) => capstone.id),
                  },
                },
              ],
            },
            orderBy: [{ sortOrder: 'asc' }, { slug: 'asc' }],
          }),
    ]);

    const cluesByAssessmentItemId = groupBy(
      clues,
      (clue) => clue.assessmentItemDraftId,
    );
    const assessmentItemsByLessonId = groupBy(
      assessmentItems.filter(
        (assessmentItem) => assessmentItem.lessonDraftId != null,
      ),
      (assessmentItem) => assessmentItem.lessonDraftId,
    );
    const assessmentItemsByLevelId = groupBy(
      assessmentItems.filter(
        (assessmentItem) => assessmentItem.levelDraftId != null,
      ),
      (assessmentItem) => assessmentItem.levelDraftId,
    );
    const lessonsByLevelId = groupBy(lessons, (lesson) => lesson.levelDraftId);
    const miniProjectsByLevelId = groupBy(
      miniProjects,
      (miniProject) => miniProject.levelDraftId,
    );
    const capstonesByLevelId = groupBy(
      capstones,
      (capstone) => capstone.levelDraftId,
    );
    const rubricCriteriaByMiniProjectId = groupBy(
      rubricCriteria.filter(
        (criterion) => criterion.miniProjectDraftId != null,
      ),
      (criterion) => criterion.miniProjectDraftId,
    );
    const rubricCriteriaByCapstoneId = groupBy(
      rubricCriteria.filter((criterion) => criterion.capstoneDraftId != null),
      (criterion) => criterion.capstoneDraftId,
    );

    return {
      ...this.createDraftRootSummary(draft, {
        roadmapLevels: roadmapLevels.length,
        lessons: lessons.length,
        assessmentItems: assessmentItems.length,
        datasets: datasets.length,
        miniProjects: miniProjects.length,
        capstones: capstones.length,
      }),
      datasets: datasets.map((dataset) => this.mapDataset(dataset)),
      roadmapLevels: roadmapLevels.map((roadmapLevel) => ({
        id: roadmapLevel.id,
        prerequisiteLevelId: roadmapLevel.prerequisiteLevelId,
        slug: roadmapLevel.slug,
        code: roadmapLevel.code,
        title: roadmapLevel.title,
        description: roadmapLevel.description,
        sortOrder: roadmapLevel.sortOrder,
        lessons: (lessonsByLevelId.get(roadmapLevel.id) ?? []).map(
          (lesson) => ({
            id: lesson.id,
            slug: lesson.slug,
            title: lesson.title,
            learningObjectives: lesson.learningObjectives,
            contentMarkdown: lesson.contentMarkdown,
            sortOrder: lesson.sortOrder,
            assessmentItems: (
              assessmentItemsByLessonId.get(lesson.id) ?? []
            ).map((assessmentItem) =>
              this.mapAssessmentItem(
                assessmentItem,
                cluesByAssessmentItemId.get(assessmentItem.id) ?? [],
              ),
            ),
          }),
        ),
        assessmentItems: (
          assessmentItemsByLevelId.get(roadmapLevel.id) ?? []
        ).map((assessmentItem) =>
          this.mapAssessmentItem(
            assessmentItem,
            cluesByAssessmentItemId.get(assessmentItem.id) ?? [],
          ),
        ),
        miniProjects: (miniProjectsByLevelId.get(roadmapLevel.id) ?? []).map(
          (miniProject) => ({
            id: miniProject.id,
            datasetDraftId: miniProject.datasetDraftId,
            slug: miniProject.slug,
            title: miniProject.title,
            brief: miniProject.brief,
            passThreshold: miniProject.passThreshold,
            rubricCriteria: (
              rubricCriteriaByMiniProjectId.get(miniProject.id) ?? []
            ).map((criterion) => this.mapRubricCriterion(criterion)),
          }),
        ),
        capstones: (capstonesByLevelId.get(roadmapLevel.id) ?? []).map(
          (capstone) => ({
            id: capstone.id,
            datasetDraftId: capstone.datasetDraftId,
            slug: capstone.slug,
            title: capstone.title,
            brief: capstone.brief,
            completionThreshold: capstone.completionThreshold,
            rubricCriteria: (
              rubricCriteriaByCapstoneId.get(capstone.id) ?? []
            ).map((criterion) => this.mapRubricCriterion(criterion)),
          }),
        ),
      })),
    };
  }

  async publishDraftRevision(
    input: PublishDraftRevisionInput,
  ): Promise<PublishedRevision> {
    const latestPublishedRevision =
      await this.prisma.publishedRevision.findFirst({
        where: { sourceDraftId: input.draftId },
        orderBy: [
          { publishedAt: 'desc' },
          { learnerVisibleAt: 'desc' },
          { id: 'desc' },
        ],
      });

    return this.publishedRevisionStore.createPublishedRevisionSnapshot({
      sourceDraftId: input.draftId,
      publishedByAdminId: input.publishedByAdminId,
      priorPublishedRevisionId: latestPublishedRevision?.id ?? null,
      publishNotes: input.publishNotes,
      publishedAt: input.publishedAt,
      learnerVisibleAt: input.learnerVisibleAt,
    });
  }

  private createDraftRootSummary(
    draft: DraftWithLatestPublishedRevision,
    counts: AdminDraftCounts,
  ): AdminDraftRootSummary {
    return {
      id: draft.id,
      slug: draft.slug,
      title: draft.title,
      status: draft.status,
      notes: draft.notes,
      createdByAdminId: draft.createdByAdminId,
      updatedByAdminId: draft.updatedByAdminId,
      createdAt: draft.createdAt,
      updatedAt: draft.updatedAt,
      counts,
      latestPublishedRevision: mapPublishedRevisionSummary(
        draft.publishedRevisions[0] ?? null,
      ),
    };
  }

  private mapAssessmentItem(
    assessmentItem: DraftAssessmentItem,
    clues: DraftAssessmentClue[],
  ): AdminDraftAssessmentItemPreview {
    return {
      id: assessmentItem.id,
      lessonDraftId: assessmentItem.lessonDraftId,
      levelDraftId: assessmentItem.levelDraftId,
      datasetDraftId: assessmentItem.datasetDraftId,
      kind: assessmentItem.kind,
      slug: assessmentItem.slug,
      prompt: assessmentItem.prompt,
      sortOrder: assessmentItem.sortOrder,
      passThreshold: assessmentItem.passThreshold,
      maxClues: assessmentItem.maxClues,
      retryLimit: assessmentItem.retryLimit,
      expectedAnswerSql: assessmentItem.expectedAnswerSql,
      clues: clues.map((clue) => ({
        id: clue.id,
        sortOrder: clue.sortOrder,
        clueText: clue.clueText,
        penalty: clue.penalty,
      })),
    };
  }

  private mapDataset(
    dataset: DraftSandboxDataset,
  ): AdminDraftSandboxDatasetPreview {
    return {
      id: dataset.id,
      slug: dataset.slug,
      name: dataset.name,
      description: dataset.description,
      schemaName: dataset.schemaName,
      isReadonlyBaseline: dataset.isReadonlyBaseline,
    };
  }

  private mapRubricCriterion(
    rubricCriterion: DraftRubricCriterion,
  ): AdminDraftRubricCriterionPreview {
    return {
      id: rubricCriterion.id,
      slug: rubricCriterion.slug,
      label: rubricCriterion.label,
      description: rubricCriterion.description,
      weight: rubricCriterion.weight,
      minScore: rubricCriterion.minScore,
      maxScore: rubricCriterion.maxScore,
      sortOrder: rubricCriterion.sortOrder,
    };
  }
}

function mapPublishedRevisionSummary(
  publishedRevision: PublishedRevision | null,
): AdminPublishedRevisionSummary | null {
  if (publishedRevision == null) {
    return null;
  }

  return {
    id: publishedRevision.id,
    priorPublishedRevisionId: publishedRevision.priorPublishedRevisionId,
    publishNotes: publishedRevision.publishNotes,
    immutableSnapshotCreated: publishedRevision.immutableSnapshotCreated,
    publishedAt: publishedRevision.publishedAt,
    learnerVisibleAt: publishedRevision.learnerVisibleAt,
  };
}

function groupBy<T>(
  items: readonly T[],
  keySelector: (item: T) => string | null,
): Map<string, T[]> {
  const groups = new Map<string, T[]>();

  for (const item of items) {
    const key = keySelector(item);

    if (key == null) {
      continue;
    }

    const existingItems = groups.get(key);

    if (existingItems == null) {
      groups.set(key, [item]);
      continue;
    }

    existingItems.push(item);
  }

  return groups;
}
