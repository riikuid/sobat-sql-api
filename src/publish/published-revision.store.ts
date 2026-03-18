import { Injectable } from '@nestjs/common';
import { type Prisma, type PublishedRevision } from '@prisma/client';
import { gradingRules } from '../contracts/v1/rules';
import { PrismaService } from '../prisma/prisma.service';

export interface CreatePublishedRevisionSnapshotInput {
  sourceDraftId: string;
  publishedByAdminId: string;
  priorPublishedRevisionId?: string | null;
  publishNotes?: string | null;
  publishedAt?: Date;
  learnerVisibleAt?: Date;
  cluePenaltyPerUse?: number;
  maxCluesPerItem?: number;
  lessonExamPassThreshold?: number;
  examRetryCapPerPublishedRevision?: number;
  capstoneCompletionThreshold?: number;
}

interface PublishedRevisionSnapshotSettings {
  cluePenaltyPerUse: number;
  maxCluesPerItem: number;
  lessonExamPassThreshold: number;
  examRetryCapPerPublishedRevision: number;
  capstoneCompletionThreshold: number;
}

@Injectable()
export class PublishedRevisionStore {
  constructor(private readonly prisma: PrismaService) {}

  async createPublishedRevisionSnapshot(
    input: CreatePublishedRevisionSnapshotInput,
  ): Promise<PublishedRevision> {
    return this.prisma.$transaction(async (tx) => {
      await tx.contentDraft.findUniqueOrThrow({
        where: { id: input.sourceDraftId },
      });

      const priorPublishedRevision =
        input.priorPublishedRevisionId == null
          ? null
          : await tx.publishedRevision.findUniqueOrThrow({
              where: { id: input.priorPublishedRevisionId },
            });

      if (
        priorPublishedRevision != null &&
        priorPublishedRevision.sourceDraftId !== input.sourceDraftId
      ) {
        throw new Error(
          'Prior published revision must belong to the same source draft',
        );
      }

      const [
        draftRoadmapLevels,
        draftLessons,
        draftDatasets,
        draftAssessmentItems,
        draftMiniProjects,
        draftCapstones,
      ] = await Promise.all([
        tx.draftRoadmapLevel.findMany({
          where: { draftId: input.sourceDraftId },
          orderBy: [{ sortOrder: 'asc' }, { slug: 'asc' }],
        }),
        tx.draftLesson.findMany({
          where: { draftId: input.sourceDraftId },
          orderBy: [{ sortOrder: 'asc' }, { slug: 'asc' }],
        }),
        tx.draftSandboxDataset.findMany({
          where: { draftId: input.sourceDraftId },
          orderBy: [{ slug: 'asc' }],
        }),
        tx.draftAssessmentItem.findMany({
          where: { draftId: input.sourceDraftId },
          orderBy: [{ sortOrder: 'asc' }, { slug: 'asc' }],
        }),
        tx.draftMiniProject.findMany({
          where: { draftId: input.sourceDraftId },
          orderBy: [{ slug: 'asc' }],
        }),
        tx.draftCapstone.findMany({
          where: { draftId: input.sourceDraftId },
          orderBy: [{ slug: 'asc' }],
        }),
      ]);

      const draftAssessmentClues =
        draftAssessmentItems.length === 0
          ? []
          : await tx.draftAssessmentClue.findMany({
              where: {
                assessmentItemDraftId: {
                  in: draftAssessmentItems.map((item) => item.id),
                },
              },
              orderBy: [{ assessmentItemDraftId: 'asc' }, { sortOrder: 'asc' }],
            });

      const rubricCriterionFilters: Prisma.DraftRubricCriterionWhereInput[] =
        [];

      if (draftMiniProjects.length > 0) {
        rubricCriterionFilters.push({
          miniProjectDraftId: {
            in: draftMiniProjects.map((project) => project.id),
          },
        });
      }

      if (draftCapstones.length > 0) {
        rubricCriterionFilters.push({
          capstoneDraftId: {
            in: draftCapstones.map((capstone) => capstone.id),
          },
        });
      }

      const draftRubricCriteria =
        rubricCriterionFilters.length === 0
          ? []
          : await tx.draftRubricCriterion.findMany({
              where: { OR: rubricCriterionFilters },
              orderBy: [{ sortOrder: 'asc' }, { slug: 'asc' }],
            });

      const publishedAt = input.publishedAt ?? new Date();
      const learnerVisibleAt = input.learnerVisibleAt ?? publishedAt;
      const snapshotSettings = resolveSnapshotSettings(
        input,
        priorPublishedRevision,
      );

      const publishedRevision = await tx.publishedRevision.create({
        data: {
          sourceDraftId: input.sourceDraftId,
          publishedByAdminId: input.publishedByAdminId,
          priorPublishedRevisionId: input.priorPublishedRevisionId ?? null,
          publishNotes: input.publishNotes ?? null,
          immutableSnapshotCreated: true,
          publishedAt,
          learnerVisibleAt,
          ...snapshotSettings,
        },
      });

      const levelRevisionIdsBySourceDraftId = new Map<string, string>();

      for (const level of draftRoadmapLevels) {
        const levelRevision = await tx.roadmapLevelRevision.create({
          data: {
            publishedRevisionId: publishedRevision.id,
            sourceLevelDraftId: level.id,
            prerequisiteLevelRevisionId: null,
            slug: level.slug,
            code: level.code,
            title: level.title,
            description: level.description,
            sortOrder: level.sortOrder,
          },
        });

        levelRevisionIdsBySourceDraftId.set(level.id, levelRevision.id);
      }

      for (const level of draftRoadmapLevels) {
        if (level.prerequisiteLevelId == null) {
          continue;
        }

        await tx.roadmapLevelRevision.update({
          where: {
            id: requireMappedRevisionId(
              levelRevisionIdsBySourceDraftId,
              level.id,
              'roadmap level',
            ),
          },
          data: {
            prerequisiteLevelRevisionId: requireMappedRevisionId(
              levelRevisionIdsBySourceDraftId,
              level.prerequisiteLevelId,
              'roadmap level prerequisite',
            ),
          },
        });
      }

      const lessonRevisionIdsBySourceDraftId = new Map<string, string>();

      for (const lesson of draftLessons) {
        const lessonRevision = await tx.lessonRevision.create({
          data: {
            publishedRevisionId: publishedRevision.id,
            sourceLessonDraftId: lesson.id,
            levelRevisionId: requireMappedRevisionId(
              levelRevisionIdsBySourceDraftId,
              lesson.levelDraftId,
              'lesson level',
            ),
            slug: lesson.slug,
            title: lesson.title,
            learningObjectives: lesson.learningObjectives,
            contentMarkdown: lesson.contentMarkdown,
            sortOrder: lesson.sortOrder,
          },
        });

        lessonRevisionIdsBySourceDraftId.set(lesson.id, lessonRevision.id);
      }

      const datasetRevisionIdsBySourceDraftId = new Map<string, string>();

      for (const dataset of draftDatasets) {
        const datasetRevision = await tx.sandboxDatasetRevision.create({
          data: {
            publishedRevisionId: publishedRevision.id,
            sourceDatasetDraftId: dataset.id,
            slug: dataset.slug,
            name: dataset.name,
            description: dataset.description,
            schemaName: dataset.schemaName,
            isReadonlyBaseline: dataset.isReadonlyBaseline,
          },
        });

        datasetRevisionIdsBySourceDraftId.set(dataset.id, datasetRevision.id);
      }

      const assessmentItemRevisionIdsBySourceDraftId = new Map<
        string,
        string
      >();

      for (const assessmentItem of draftAssessmentItems) {
        const assessmentItemRevision = await tx.assessmentItemRevision.create({
          data: {
            publishedRevisionId: publishedRevision.id,
            sourceAssessmentDraftId: assessmentItem.id,
            lessonRevisionId:
              assessmentItem.lessonDraftId == null
                ? null
                : requireMappedRevisionId(
                    lessonRevisionIdsBySourceDraftId,
                    assessmentItem.lessonDraftId,
                    'assessment lesson',
                  ),
            levelRevisionId:
              assessmentItem.levelDraftId == null
                ? null
                : requireMappedRevisionId(
                    levelRevisionIdsBySourceDraftId,
                    assessmentItem.levelDraftId,
                    'assessment level',
                  ),
            datasetRevisionId:
              assessmentItem.datasetDraftId == null
                ? null
                : requireMappedRevisionId(
                    datasetRevisionIdsBySourceDraftId,
                    assessmentItem.datasetDraftId,
                    'assessment dataset',
                  ),
            kind: assessmentItem.kind,
            slug: assessmentItem.slug,
            prompt: assessmentItem.prompt,
            sortOrder: assessmentItem.sortOrder,
            passThreshold: assessmentItem.passThreshold,
            maxClues: assessmentItem.maxClues,
            cluePenaltyPerUse: snapshotSettings.cluePenaltyPerUse,
            retryLimit: assessmentItem.retryLimit,
            expectedAnswerSql: assessmentItem.expectedAnswerSql,
          },
        });

        assessmentItemRevisionIdsBySourceDraftId.set(
          assessmentItem.id,
          assessmentItemRevision.id,
        );
      }

      for (const clue of draftAssessmentClues) {
        await tx.assessmentClueRevision.create({
          data: {
            publishedRevisionId: publishedRevision.id,
            sourceAssessmentClueDraftId: clue.id,
            assessmentItemRevisionId: requireMappedRevisionId(
              assessmentItemRevisionIdsBySourceDraftId,
              clue.assessmentItemDraftId,
              'assessment clue parent',
            ),
            sortOrder: clue.sortOrder,
            clueText: clue.clueText,
            penalty: clue.penalty,
          },
        });
      }

      const miniProjectRevisionIdsBySourceDraftId = new Map<string, string>();

      for (const miniProject of draftMiniProjects) {
        const miniProjectRevision = await tx.miniProjectRevision.create({
          data: {
            publishedRevisionId: publishedRevision.id,
            sourceMiniProjectDraftId: miniProject.id,
            levelRevisionId: requireMappedRevisionId(
              levelRevisionIdsBySourceDraftId,
              miniProject.levelDraftId,
              'mini-project level',
            ),
            datasetRevisionId:
              miniProject.datasetDraftId == null
                ? null
                : requireMappedRevisionId(
                    datasetRevisionIdsBySourceDraftId,
                    miniProject.datasetDraftId,
                    'mini-project dataset',
                  ),
            slug: miniProject.slug,
            title: miniProject.title,
            brief: miniProject.brief,
            passThreshold: miniProject.passThreshold,
          },
        });

        miniProjectRevisionIdsBySourceDraftId.set(
          miniProject.id,
          miniProjectRevision.id,
        );
      }

      const capstoneRevisionIdsBySourceDraftId = new Map<string, string>();

      for (const capstone of draftCapstones) {
        const capstoneRevision = await tx.capstoneRevision.create({
          data: {
            publishedRevisionId: publishedRevision.id,
            sourceCapstoneDraftId: capstone.id,
            levelRevisionId: requireMappedRevisionId(
              levelRevisionIdsBySourceDraftId,
              capstone.levelDraftId,
              'capstone level',
            ),
            datasetRevisionId:
              capstone.datasetDraftId == null
                ? null
                : requireMappedRevisionId(
                    datasetRevisionIdsBySourceDraftId,
                    capstone.datasetDraftId,
                    'capstone dataset',
                  ),
            slug: capstone.slug,
            title: capstone.title,
            brief: capstone.brief,
            completionThreshold: capstone.completionThreshold,
          },
        });

        capstoneRevisionIdsBySourceDraftId.set(
          capstone.id,
          capstoneRevision.id,
        );
      }

      for (const rubricCriterion of draftRubricCriteria) {
        await tx.rubricCriterionRevision.create({
          data: {
            publishedRevisionId: publishedRevision.id,
            sourceRubricCriterionDraftId: rubricCriterion.id,
            miniProjectRevisionId:
              rubricCriterion.miniProjectDraftId == null
                ? null
                : requireMappedRevisionId(
                    miniProjectRevisionIdsBySourceDraftId,
                    rubricCriterion.miniProjectDraftId,
                    'rubric mini-project',
                  ),
            capstoneRevisionId:
              rubricCriterion.capstoneDraftId == null
                ? null
                : requireMappedRevisionId(
                    capstoneRevisionIdsBySourceDraftId,
                    rubricCriterion.capstoneDraftId,
                    'rubric capstone',
                  ),
            slug: rubricCriterion.slug,
            label: rubricCriterion.label,
            description: rubricCriterion.description,
            weight: rubricCriterion.weight,
            minScore: rubricCriterion.minScore,
            maxScore: rubricCriterion.maxScore,
            sortOrder: rubricCriterion.sortOrder,
          },
        });
      }

      return publishedRevision;
    });
  }
}

function resolveSnapshotSettings(
  input: CreatePublishedRevisionSnapshotInput,
  priorPublishedRevision: PublishedRevision | null,
): PublishedRevisionSnapshotSettings {
  return {
    cluePenaltyPerUse:
      input.cluePenaltyPerUse ??
      priorPublishedRevision?.cluePenaltyPerUse ??
      gradingRules.cluePenalty,
    maxCluesPerItem:
      input.maxCluesPerItem ??
      priorPublishedRevision?.maxCluesPerItem ??
      gradingRules.maxCluesPerItem,
    lessonExamPassThreshold:
      input.lessonExamPassThreshold ??
      priorPublishedRevision?.lessonExamPassThreshold ??
      gradingRules.lessonExamPassThreshold,
    examRetryCapPerPublishedRevision:
      input.examRetryCapPerPublishedRevision ??
      priorPublishedRevision?.examRetryCapPerPublishedRevision ??
      gradingRules.examRetryCapPerPublishedRevision,
    capstoneCompletionThreshold:
      input.capstoneCompletionThreshold ??
      priorPublishedRevision?.capstoneCompletionThreshold ??
      gradingRules.capstoneCompletionThreshold,
  };
}

function requireMappedRevisionId(
  revisionIdsBySourceDraftId: ReadonlyMap<string, string>,
  sourceDraftId: string,
  relationName: string,
): string {
  const revisionId = revisionIdsBySourceDraftId.get(sourceDraftId);

  if (revisionId == null) {
    throw new Error(
      `Missing ${relationName} snapshot for source draft ${sourceDraftId}`,
    );
  }

  return revisionId;
}
