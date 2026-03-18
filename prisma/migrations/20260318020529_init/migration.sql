-- CreateEnum
CREATE TYPE "AdminRole" AS ENUM ('CONTENT_ADMIN');

-- CreateEnum
CREATE TYPE "DraftStatus" AS ENUM ('ACTIVE', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "AssessmentKind" AS ENUM ('LESSON_QUIZ', 'LEVEL_EXAM');

-- CreateEnum
CREATE TYPE "AssessmentAttemptStatus" AS ENUM ('IN_PROGRESS', 'SUBMITTED', 'GRADED');

-- CreateEnum
CREATE TYPE "RestoreCodeStatus" AS ENUM ('ACTIVE', 'REVOKED');

-- CreateEnum
CREATE TYPE "ProgressSnapshotReason" AS ENUM ('AUTO_SAVE', 'RESTORE', 'MANUAL');

-- CreateEnum
CREATE TYPE "SandboxSessionStatus" AS ENUM ('ACTIVE', 'RESET', 'CLOSED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "SandboxAuditEvent" AS ENUM ('SESSION_OPENED', 'SESSION_OPEN_REJECTED', 'QUERY_EXECUTED', 'QUERY_REJECTED', 'SESSION_RESET', 'SESSION_CLOSED');

-- CreateEnum
CREATE TYPE "SandboxAuditStatus" AS ENUM ('SUCCESS', 'FAILURE');

-- CreateEnum
CREATE TYPE "SandboxFailureReason" AS ENUM ('STATEMENT_NOT_ALLOWED', 'RESULT_ROW_CAP_EXCEEDED', 'STATEMENT_TIMEOUT', 'SESSION_CAP_REACHED');

-- CreateEnum
CREATE TYPE "SandboxStatementKind" AS ENUM ('SELECT', 'WITH', 'READ_ONLY_EXPLAIN', 'CREATE_TEMP_TABLE', 'INSERT', 'UPDATE', 'DELETE', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "SubmissionStatus" AS ENUM ('IN_PROGRESS', 'SUBMITTED', 'GRADED');

-- CreateTable
CREATE TABLE "AdminUser" (
    "id" UUID NOT NULL,
    "email" VARCHAR(320) NOT NULL,
    "passwordHash" VARCHAR(255) NOT NULL,
    "role" "AdminRole" NOT NULL DEFAULT 'CONTENT_ADMIN',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContentDraft" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "status" "DraftStatus" NOT NULL DEFAULT 'ACTIVE',
    "notes" TEXT,
    "createdByAdminId" UUID NOT NULL,
    "updatedByAdminId" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "ContentDraft_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DraftRoadmapLevel" (
    "id" UUID NOT NULL,
    "draftId" UUID NOT NULL,
    "prerequisiteLevelId" UUID,
    "slug" VARCHAR(120) NOT NULL,
    "code" VARCHAR(32) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "description" TEXT,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "DraftRoadmapLevel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DraftLesson" (
    "id" UUID NOT NULL,
    "draftId" UUID NOT NULL,
    "levelDraftId" UUID NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "learningObjectives" TEXT,
    "contentMarkdown" TEXT,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "DraftLesson_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DraftAssessmentItem" (
    "id" UUID NOT NULL,
    "draftId" UUID NOT NULL,
    "lessonDraftId" UUID,
    "levelDraftId" UUID,
    "datasetDraftId" UUID,
    "kind" "AssessmentKind" NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "prompt" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "passThreshold" INTEGER NOT NULL DEFAULT 70,
    "maxClues" INTEGER NOT NULL DEFAULT 2,
    "retryLimit" INTEGER,
    "expectedAnswerSql" TEXT,

    CONSTRAINT "DraftAssessmentItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DraftAssessmentClue" (
    "id" UUID NOT NULL,
    "assessmentItemDraftId" UUID NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "clueText" TEXT NOT NULL,
    "penalty" INTEGER NOT NULL DEFAULT -10,

    CONSTRAINT "DraftAssessmentClue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DraftSandboxDataset" (
    "id" UUID NOT NULL,
    "draftId" UUID NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "description" TEXT,
    "schemaName" VARCHAR(63),
    "isReadonlyBaseline" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "DraftSandboxDataset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DraftMiniProject" (
    "id" UUID NOT NULL,
    "draftId" UUID NOT NULL,
    "levelDraftId" UUID NOT NULL,
    "datasetDraftId" UUID,
    "slug" VARCHAR(120) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "brief" TEXT NOT NULL,
    "passThreshold" INTEGER,

    CONSTRAINT "DraftMiniProject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DraftCapstone" (
    "id" UUID NOT NULL,
    "draftId" UUID NOT NULL,
    "levelDraftId" UUID NOT NULL,
    "datasetDraftId" UUID,
    "slug" VARCHAR(120) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "brief" TEXT NOT NULL,
    "completionThreshold" INTEGER NOT NULL DEFAULT 80,

    CONSTRAINT "DraftCapstone_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DraftRubricCriterion" (
    "id" UUID NOT NULL,
    "miniProjectDraftId" UUID,
    "capstoneDraftId" UUID,
    "slug" VARCHAR(120) NOT NULL,
    "label" VARCHAR(160) NOT NULL,
    "description" TEXT,
    "weight" INTEGER NOT NULL DEFAULT 1,
    "minScore" INTEGER NOT NULL DEFAULT 0,
    "maxScore" INTEGER NOT NULL DEFAULT 100,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "DraftRubricCriterion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PublishedRevision" (
    "id" UUID NOT NULL,
    "sourceDraftId" UUID NOT NULL,
    "publishedByAdminId" UUID NOT NULL,
    "priorPublishedRevisionId" UUID,
    "publishNotes" TEXT,
    "immutableSnapshotCreated" BOOLEAN NOT NULL DEFAULT true,
    "publishedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "learnerVisibleAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "cluePenaltyPerUse" INTEGER NOT NULL DEFAULT -10,
    "maxCluesPerItem" INTEGER NOT NULL DEFAULT 2,
    "lessonExamPassThreshold" INTEGER NOT NULL DEFAULT 70,
    "examRetryCapPerPublishedRevision" INTEGER NOT NULL DEFAULT 3,
    "capstoneCompletionThreshold" INTEGER NOT NULL DEFAULT 80,

    CONSTRAINT "PublishedRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoadmapLevelRevision" (
    "id" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "sourceLevelDraftId" UUID NOT NULL,
    "prerequisiteLevelRevisionId" UUID,
    "slug" VARCHAR(120) NOT NULL,
    "code" VARCHAR(32) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "description" TEXT,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "RoadmapLevelRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LessonRevision" (
    "id" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "sourceLessonDraftId" UUID NOT NULL,
    "levelRevisionId" UUID NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "learningObjectives" TEXT,
    "contentMarkdown" TEXT,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "LessonRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentItemRevision" (
    "id" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "sourceAssessmentDraftId" UUID NOT NULL,
    "lessonRevisionId" UUID,
    "levelRevisionId" UUID,
    "datasetRevisionId" UUID,
    "kind" "AssessmentKind" NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "prompt" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "passThreshold" INTEGER NOT NULL,
    "maxClues" INTEGER NOT NULL,
    "cluePenaltyPerUse" INTEGER NOT NULL,
    "retryLimit" INTEGER,
    "expectedAnswerSql" TEXT,

    CONSTRAINT "AssessmentItemRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentClueRevision" (
    "id" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "sourceAssessmentClueDraftId" UUID NOT NULL,
    "assessmentItemRevisionId" UUID NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "clueText" TEXT NOT NULL,
    "penalty" INTEGER NOT NULL,

    CONSTRAINT "AssessmentClueRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SandboxDatasetRevision" (
    "id" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "sourceDatasetDraftId" UUID NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "description" TEXT,
    "schemaName" VARCHAR(63),
    "isReadonlyBaseline" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "SandboxDatasetRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MiniProjectRevision" (
    "id" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "sourceMiniProjectDraftId" UUID NOT NULL,
    "levelRevisionId" UUID NOT NULL,
    "datasetRevisionId" UUID,
    "slug" VARCHAR(120) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "brief" TEXT NOT NULL,
    "passThreshold" INTEGER,

    CONSTRAINT "MiniProjectRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CapstoneRevision" (
    "id" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "sourceCapstoneDraftId" UUID NOT NULL,
    "levelRevisionId" UUID NOT NULL,
    "datasetRevisionId" UUID,
    "slug" VARCHAR(120) NOT NULL,
    "title" VARCHAR(160) NOT NULL,
    "brief" TEXT NOT NULL,
    "completionThreshold" INTEGER NOT NULL DEFAULT 80,

    CONSTRAINT "CapstoneRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RubricCriterionRevision" (
    "id" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "sourceRubricCriterionDraftId" UUID NOT NULL,
    "miniProjectRevisionId" UUID,
    "capstoneRevisionId" UUID,
    "slug" VARCHAR(120) NOT NULL,
    "label" VARCHAR(160) NOT NULL,
    "description" TEXT,
    "weight" INTEGER NOT NULL DEFAULT 1,
    "minScore" INTEGER NOT NULL DEFAULT 0,
    "maxScore" INTEGER NOT NULL DEFAULT 100,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "RubricCriterionRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnonymousLearner" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,
    "lastActiveAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnonymousLearner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RestoreCodeRecord" (
    "id" UUID NOT NULL,
    "learnerId" UUID NOT NULL,
    "restoreCodeHash" VARCHAR(255) NOT NULL,
    "groupedFormat" VARCHAR(32) NOT NULL DEFAULT 'XXXX-XXXX-XXXX-XXXX',
    "segmentLength" INTEGER NOT NULL DEFAULT 4,
    "segmentCount" INTEGER NOT NULL DEFAULT 4,
    "status" "RestoreCodeStatus" NOT NULL DEFAULT 'ACTIVE',
    "issuedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSuccessfulLookupAt" TIMESTAMPTZ(6),
    "lastFailedLookupAt" TIMESTAMPTZ(6),
    "failedLookupCount" INTEGER NOT NULL DEFAULT 0,
    "revokedAt" TIMESTAMPTZ(6),

    CONSTRAINT "RestoreCodeRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentAttempt" (
    "id" UUID NOT NULL,
    "learnerId" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "assessmentItemRevisionId" UUID NOT NULL,
    "status" "AssessmentAttemptStatus" NOT NULL DEFAULT 'IN_PROGRESS',
    "startedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt" TIMESTAMPTZ(6),
    "gradedAt" TIMESTAMPTZ(6),
    "submittedAnswerSql" TEXT,
    "clueUsages" INTEGER NOT NULL DEFAULT 0,
    "clueDeductionTotal" INTEGER NOT NULL DEFAULT 0,
    "cluePenaltyPerUse" INTEGER NOT NULL,
    "maxCluesPerItem" INTEGER NOT NULL,
    "passThreshold" INTEGER NOT NULL,
    "rawScore" INTEGER,
    "finalScore" INTEGER,
    "passed" BOOLEAN,

    CONSTRAINT "AssessmentAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentAttemptClueReveal" (
    "id" UUID NOT NULL,
    "attemptId" UUID NOT NULL,
    "clueRevisionId" UUID NOT NULL,
    "usageIndex" INTEGER NOT NULL,
    "revealedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AssessmentAttemptClueReveal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MiniProjectSubmission" (
    "id" UUID NOT NULL,
    "learnerId" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "miniProjectRevisionId" UUID NOT NULL,
    "status" "SubmissionStatus" NOT NULL DEFAULT 'IN_PROGRESS',
    "startedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt" TIMESTAMPTZ(6),
    "gradedAt" TIMESTAMPTZ(6),
    "submittedSql" TEXT,
    "interpretationNotes" TEXT,
    "feedbackSummary" TEXT,
    "finalScore" INTEGER,
    "passed" BOOLEAN,

    CONSTRAINT "MiniProjectSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MiniProjectRubricScore" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "rubricCriterionRevisionId" UUID NOT NULL,
    "score" INTEGER NOT NULL,
    "notes" TEXT,

    CONSTRAINT "MiniProjectRubricScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CapstoneSubmission" (
    "id" UUID NOT NULL,
    "learnerId" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "capstoneRevisionId" UUID NOT NULL,
    "status" "SubmissionStatus" NOT NULL DEFAULT 'IN_PROGRESS',
    "startedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt" TIMESTAMPTZ(6),
    "gradedAt" TIMESTAMPTZ(6),
    "submittedSql" TEXT,
    "interpretationNotes" TEXT,
    "feedbackSummary" TEXT,
    "finalRubricScore" INTEGER,
    "completed" BOOLEAN,

    CONSTRAINT "CapstoneSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CapstoneRubricScore" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "rubricCriterionRevisionId" UUID NOT NULL,
    "score" INTEGER NOT NULL,
    "notes" TEXT,

    CONSTRAINT "CapstoneRubricScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProgressSnapshot" (
    "id" UUID NOT NULL,
    "learnerId" UUID NOT NULL,
    "activePublishedRevisionId" UUID NOT NULL,
    "lastVisitedLevelRevisionId" UUID,
    "lastVisitedLessonRevisionId" UUID,
    "latestAssessmentAttemptId" UUID,
    "latestMiniProjectSubmissionId" UUID,
    "latestCapstoneSubmissionId" UUID,
    "latestSandboxSessionId" UUID,
    "lessonQuizzesPassed" INTEGER NOT NULL DEFAULT 0,
    "levelExamsPassed" INTEGER NOT NULL DEFAULT 0,
    "miniProjectsPassed" INTEGER NOT NULL DEFAULT 0,
    "capstoneCompleted" BOOLEAN NOT NULL DEFAULT false,
    "snapshotReason" "ProgressSnapshotReason" NOT NULL DEFAULT 'AUTO_SAVE',
    "capturedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProgressSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SandboxSession" (
    "id" UUID NOT NULL,
    "learnerId" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "datasetRevisionId" UUID,
    "status" "SandboxSessionStatus" NOT NULL DEFAULT 'ACTIVE',
    "statementTimeoutMs" INTEGER NOT NULL DEFAULT 5000,
    "rowCap" INTEGER NOT NULL DEFAULT 200,
    "connectionHandle" VARCHAR(128),
    "openedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastActivityAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastResetAt" TIMESTAMPTZ(6),
    "closedAt" TIMESTAMPTZ(6),

    CONSTRAINT "SandboxSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SandboxAuditLog" (
    "id" UUID NOT NULL,
    "sessionId" UUID,
    "learnerId" UUID NOT NULL,
    "publishedRevisionId" UUID NOT NULL,
    "datasetRevisionId" UUID,
    "event" "SandboxAuditEvent" NOT NULL,
    "status" "SandboxAuditStatus" NOT NULL,
    "statementKind" "SandboxStatementKind",
    "queryHash" VARCHAR(128),
    "failureReason" "SandboxFailureReason",
    "executionLatencyMs" INTEGER,
    "rowCount" INTEGER,
    "details" TEXT,
    "occurredAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SandboxAuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ContentDraft_slug_key" ON "ContentDraft"("slug");

-- CreateIndex
CREATE INDEX "ContentDraft_createdByAdminId_idx" ON "ContentDraft"("createdByAdminId");

-- CreateIndex
CREATE INDEX "ContentDraft_updatedByAdminId_idx" ON "ContentDraft"("updatedByAdminId");

-- CreateIndex
CREATE INDEX "DraftRoadmapLevel_prerequisiteLevelId_idx" ON "DraftRoadmapLevel"("prerequisiteLevelId");

-- CreateIndex
CREATE UNIQUE INDEX "DraftRoadmapLevel_draftId_slug_key" ON "DraftRoadmapLevel"("draftId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "DraftRoadmapLevel_draftId_code_key" ON "DraftRoadmapLevel"("draftId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "DraftRoadmapLevel_draftId_sortOrder_key" ON "DraftRoadmapLevel"("draftId", "sortOrder");

-- CreateIndex
CREATE INDEX "DraftLesson_draftId_idx" ON "DraftLesson"("draftId");

-- CreateIndex
CREATE UNIQUE INDEX "DraftLesson_levelDraftId_slug_key" ON "DraftLesson"("levelDraftId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "DraftLesson_levelDraftId_sortOrder_key" ON "DraftLesson"("levelDraftId", "sortOrder");

-- CreateIndex
CREATE INDEX "DraftAssessmentItem_lessonDraftId_sortOrder_idx" ON "DraftAssessmentItem"("lessonDraftId", "sortOrder");

-- CreateIndex
CREATE INDEX "DraftAssessmentItem_levelDraftId_sortOrder_idx" ON "DraftAssessmentItem"("levelDraftId", "sortOrder");

-- CreateIndex
CREATE INDEX "DraftAssessmentItem_datasetDraftId_idx" ON "DraftAssessmentItem"("datasetDraftId");

-- CreateIndex
CREATE UNIQUE INDEX "DraftAssessmentItem_draftId_slug_key" ON "DraftAssessmentItem"("draftId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "DraftAssessmentClue_assessmentItemDraftId_sortOrder_key" ON "DraftAssessmentClue"("assessmentItemDraftId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "DraftSandboxDataset_draftId_slug_key" ON "DraftSandboxDataset"("draftId", "slug");

-- CreateIndex
CREATE INDEX "DraftMiniProject_levelDraftId_idx" ON "DraftMiniProject"("levelDraftId");

-- CreateIndex
CREATE INDEX "DraftMiniProject_datasetDraftId_idx" ON "DraftMiniProject"("datasetDraftId");

-- CreateIndex
CREATE UNIQUE INDEX "DraftMiniProject_draftId_slug_key" ON "DraftMiniProject"("draftId", "slug");

-- CreateIndex
CREATE INDEX "DraftCapstone_levelDraftId_idx" ON "DraftCapstone"("levelDraftId");

-- CreateIndex
CREATE INDEX "DraftCapstone_datasetDraftId_idx" ON "DraftCapstone"("datasetDraftId");

-- CreateIndex
CREATE UNIQUE INDEX "DraftCapstone_draftId_slug_key" ON "DraftCapstone"("draftId", "slug");

-- CreateIndex
CREATE INDEX "DraftRubricCriterion_miniProjectDraftId_sortOrder_idx" ON "DraftRubricCriterion"("miniProjectDraftId", "sortOrder");

-- CreateIndex
CREATE INDEX "DraftRubricCriterion_capstoneDraftId_sortOrder_idx" ON "DraftRubricCriterion"("capstoneDraftId", "sortOrder");

-- CreateIndex
CREATE INDEX "PublishedRevision_sourceDraftId_learnerVisibleAt_idx" ON "PublishedRevision"("sourceDraftId", "learnerVisibleAt");

-- CreateIndex
CREATE INDEX "PublishedRevision_publishedByAdminId_idx" ON "PublishedRevision"("publishedByAdminId");

-- CreateIndex
CREATE INDEX "PublishedRevision_priorPublishedRevisionId_idx" ON "PublishedRevision"("priorPublishedRevisionId");

-- CreateIndex
CREATE INDEX "RoadmapLevelRevision_prerequisiteLevelRevisionId_idx" ON "RoadmapLevelRevision"("prerequisiteLevelRevisionId");

-- CreateIndex
CREATE UNIQUE INDEX "RoadmapLevelRevision_publishedRevisionId_slug_key" ON "RoadmapLevelRevision"("publishedRevisionId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "RoadmapLevelRevision_publishedRevisionId_code_key" ON "RoadmapLevelRevision"("publishedRevisionId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "RoadmapLevelRevision_publishedRevisionId_sourceLevelDraftId_key" ON "RoadmapLevelRevision"("publishedRevisionId", "sourceLevelDraftId");

-- CreateIndex
CREATE UNIQUE INDEX "RoadmapLevelRevision_publishedRevisionId_sortOrder_key" ON "RoadmapLevelRevision"("publishedRevisionId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "LessonRevision_levelRevisionId_slug_key" ON "LessonRevision"("levelRevisionId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "LessonRevision_levelRevisionId_sortOrder_key" ON "LessonRevision"("levelRevisionId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "LessonRevision_publishedRevisionId_sourceLessonDraftId_key" ON "LessonRevision"("publishedRevisionId", "sourceLessonDraftId");

-- CreateIndex
CREATE INDEX "AssessmentItemRevision_lessonRevisionId_sortOrder_idx" ON "AssessmentItemRevision"("lessonRevisionId", "sortOrder");

-- CreateIndex
CREATE INDEX "AssessmentItemRevision_levelRevisionId_sortOrder_idx" ON "AssessmentItemRevision"("levelRevisionId", "sortOrder");

-- CreateIndex
CREATE INDEX "AssessmentItemRevision_datasetRevisionId_idx" ON "AssessmentItemRevision"("datasetRevisionId");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentItemRevision_publishedRevisionId_slug_key" ON "AssessmentItemRevision"("publishedRevisionId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentItemRevision_publishedRevisionId_sourceAssessment_key" ON "AssessmentItemRevision"("publishedRevisionId", "sourceAssessmentDraftId");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentClueRevision_assessmentItemRevisionId_sortOrder_key" ON "AssessmentClueRevision"("assessmentItemRevisionId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentClueRevision_publishedRevisionId_sourceAssessment_key" ON "AssessmentClueRevision"("publishedRevisionId", "sourceAssessmentClueDraftId");

-- CreateIndex
CREATE UNIQUE INDEX "SandboxDatasetRevision_publishedRevisionId_slug_key" ON "SandboxDatasetRevision"("publishedRevisionId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "SandboxDatasetRevision_publishedRevisionId_sourceDatasetDra_key" ON "SandboxDatasetRevision"("publishedRevisionId", "sourceDatasetDraftId");

-- CreateIndex
CREATE INDEX "MiniProjectRevision_levelRevisionId_idx" ON "MiniProjectRevision"("levelRevisionId");

-- CreateIndex
CREATE INDEX "MiniProjectRevision_datasetRevisionId_idx" ON "MiniProjectRevision"("datasetRevisionId");

-- CreateIndex
CREATE UNIQUE INDEX "MiniProjectRevision_publishedRevisionId_slug_key" ON "MiniProjectRevision"("publishedRevisionId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "MiniProjectRevision_publishedRevisionId_sourceMiniProjectDr_key" ON "MiniProjectRevision"("publishedRevisionId", "sourceMiniProjectDraftId");

-- CreateIndex
CREATE INDEX "CapstoneRevision_levelRevisionId_idx" ON "CapstoneRevision"("levelRevisionId");

-- CreateIndex
CREATE INDEX "CapstoneRevision_datasetRevisionId_idx" ON "CapstoneRevision"("datasetRevisionId");

-- CreateIndex
CREATE UNIQUE INDEX "CapstoneRevision_publishedRevisionId_slug_key" ON "CapstoneRevision"("publishedRevisionId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "CapstoneRevision_publishedRevisionId_sourceCapstoneDraftId_key" ON "CapstoneRevision"("publishedRevisionId", "sourceCapstoneDraftId");

-- CreateIndex
CREATE INDEX "RubricCriterionRevision_miniProjectRevisionId_sortOrder_idx" ON "RubricCriterionRevision"("miniProjectRevisionId", "sortOrder");

-- CreateIndex
CREATE INDEX "RubricCriterionRevision_capstoneRevisionId_sortOrder_idx" ON "RubricCriterionRevision"("capstoneRevisionId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "RubricCriterionRevision_publishedRevisionId_sourceRubricCri_key" ON "RubricCriterionRevision"("publishedRevisionId", "sourceRubricCriterionDraftId");

-- CreateIndex
CREATE UNIQUE INDEX "RestoreCodeRecord_restoreCodeHash_key" ON "RestoreCodeRecord"("restoreCodeHash");

-- CreateIndex
CREATE INDEX "RestoreCodeRecord_learnerId_status_idx" ON "RestoreCodeRecord"("learnerId", "status");

-- CreateIndex
CREATE INDEX "AssessmentAttempt_learnerId_publishedRevisionId_assessmentI_idx" ON "AssessmentAttempt"("learnerId", "publishedRevisionId", "assessmentItemRevisionId");

-- CreateIndex
CREATE INDEX "AssessmentAttempt_assessmentItemRevisionId_startedAt_idx" ON "AssessmentAttempt"("assessmentItemRevisionId", "startedAt");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentAttemptClueReveal_attemptId_clueRevisionId_key" ON "AssessmentAttemptClueReveal"("attemptId", "clueRevisionId");

-- CreateIndex
CREATE UNIQUE INDEX "AssessmentAttemptClueReveal_attemptId_usageIndex_key" ON "AssessmentAttemptClueReveal"("attemptId", "usageIndex");

-- CreateIndex
CREATE INDEX "MiniProjectSubmission_learnerId_publishedRevisionId_miniPro_idx" ON "MiniProjectSubmission"("learnerId", "publishedRevisionId", "miniProjectRevisionId");

-- CreateIndex
CREATE UNIQUE INDEX "MiniProjectRubricScore_submissionId_rubricCriterionRevision_key" ON "MiniProjectRubricScore"("submissionId", "rubricCriterionRevisionId");

-- CreateIndex
CREATE INDEX "CapstoneSubmission_learnerId_publishedRevisionId_capstoneRe_idx" ON "CapstoneSubmission"("learnerId", "publishedRevisionId", "capstoneRevisionId");

-- CreateIndex
CREATE UNIQUE INDEX "CapstoneRubricScore_submissionId_rubricCriterionRevisionId_key" ON "CapstoneRubricScore"("submissionId", "rubricCriterionRevisionId");

-- CreateIndex
CREATE INDEX "ProgressSnapshot_learnerId_activePublishedRevisionId_captur_idx" ON "ProgressSnapshot"("learnerId", "activePublishedRevisionId", "capturedAt");

-- CreateIndex
CREATE INDEX "ProgressSnapshot_lastVisitedLevelRevisionId_idx" ON "ProgressSnapshot"("lastVisitedLevelRevisionId");

-- CreateIndex
CREATE INDEX "ProgressSnapshot_lastVisitedLessonRevisionId_idx" ON "ProgressSnapshot"("lastVisitedLessonRevisionId");

-- CreateIndex
CREATE INDEX "SandboxSession_learnerId_status_idx" ON "SandboxSession"("learnerId", "status");

-- CreateIndex
CREATE INDEX "SandboxSession_publishedRevisionId_idx" ON "SandboxSession"("publishedRevisionId");

-- CreateIndex
CREATE INDEX "SandboxSession_datasetRevisionId_idx" ON "SandboxSession"("datasetRevisionId");

-- CreateIndex
CREATE INDEX "SandboxAuditLog_sessionId_occurredAt_idx" ON "SandboxAuditLog"("sessionId", "occurredAt");

-- CreateIndex
CREATE INDEX "SandboxAuditLog_learnerId_occurredAt_idx" ON "SandboxAuditLog"("learnerId", "occurredAt");

-- CreateIndex
CREATE INDEX "SandboxAuditLog_publishedRevisionId_occurredAt_idx" ON "SandboxAuditLog"("publishedRevisionId", "occurredAt");

-- AddForeignKey
ALTER TABLE "ContentDraft" ADD CONSTRAINT "ContentDraft_createdByAdminId_fkey" FOREIGN KEY ("createdByAdminId") REFERENCES "AdminUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContentDraft" ADD CONSTRAINT "ContentDraft_updatedByAdminId_fkey" FOREIGN KEY ("updatedByAdminId") REFERENCES "AdminUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftRoadmapLevel" ADD CONSTRAINT "DraftRoadmapLevel_draftId_fkey" FOREIGN KEY ("draftId") REFERENCES "ContentDraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftRoadmapLevel" ADD CONSTRAINT "DraftRoadmapLevel_prerequisiteLevelId_fkey" FOREIGN KEY ("prerequisiteLevelId") REFERENCES "DraftRoadmapLevel"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftLesson" ADD CONSTRAINT "DraftLesson_draftId_fkey" FOREIGN KEY ("draftId") REFERENCES "ContentDraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftLesson" ADD CONSTRAINT "DraftLesson_levelDraftId_fkey" FOREIGN KEY ("levelDraftId") REFERENCES "DraftRoadmapLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftAssessmentItem" ADD CONSTRAINT "DraftAssessmentItem_draftId_fkey" FOREIGN KEY ("draftId") REFERENCES "ContentDraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftAssessmentItem" ADD CONSTRAINT "DraftAssessmentItem_lessonDraftId_fkey" FOREIGN KEY ("lessonDraftId") REFERENCES "DraftLesson"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftAssessmentItem" ADD CONSTRAINT "DraftAssessmentItem_levelDraftId_fkey" FOREIGN KEY ("levelDraftId") REFERENCES "DraftRoadmapLevel"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftAssessmentItem" ADD CONSTRAINT "DraftAssessmentItem_datasetDraftId_fkey" FOREIGN KEY ("datasetDraftId") REFERENCES "DraftSandboxDataset"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftAssessmentClue" ADD CONSTRAINT "DraftAssessmentClue_assessmentItemDraftId_fkey" FOREIGN KEY ("assessmentItemDraftId") REFERENCES "DraftAssessmentItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftSandboxDataset" ADD CONSTRAINT "DraftSandboxDataset_draftId_fkey" FOREIGN KEY ("draftId") REFERENCES "ContentDraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftMiniProject" ADD CONSTRAINT "DraftMiniProject_draftId_fkey" FOREIGN KEY ("draftId") REFERENCES "ContentDraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftMiniProject" ADD CONSTRAINT "DraftMiniProject_levelDraftId_fkey" FOREIGN KEY ("levelDraftId") REFERENCES "DraftRoadmapLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftMiniProject" ADD CONSTRAINT "DraftMiniProject_datasetDraftId_fkey" FOREIGN KEY ("datasetDraftId") REFERENCES "DraftSandboxDataset"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftCapstone" ADD CONSTRAINT "DraftCapstone_draftId_fkey" FOREIGN KEY ("draftId") REFERENCES "ContentDraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftCapstone" ADD CONSTRAINT "DraftCapstone_levelDraftId_fkey" FOREIGN KEY ("levelDraftId") REFERENCES "DraftRoadmapLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftCapstone" ADD CONSTRAINT "DraftCapstone_datasetDraftId_fkey" FOREIGN KEY ("datasetDraftId") REFERENCES "DraftSandboxDataset"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftRubricCriterion" ADD CONSTRAINT "DraftRubricCriterion_miniProjectDraftId_fkey" FOREIGN KEY ("miniProjectDraftId") REFERENCES "DraftMiniProject"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DraftRubricCriterion" ADD CONSTRAINT "DraftRubricCriterion_capstoneDraftId_fkey" FOREIGN KEY ("capstoneDraftId") REFERENCES "DraftCapstone"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PublishedRevision" ADD CONSTRAINT "PublishedRevision_sourceDraftId_fkey" FOREIGN KEY ("sourceDraftId") REFERENCES "ContentDraft"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PublishedRevision" ADD CONSTRAINT "PublishedRevision_publishedByAdminId_fkey" FOREIGN KEY ("publishedByAdminId") REFERENCES "AdminUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PublishedRevision" ADD CONSTRAINT "PublishedRevision_priorPublishedRevisionId_fkey" FOREIGN KEY ("priorPublishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoadmapLevelRevision" ADD CONSTRAINT "RoadmapLevelRevision_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoadmapLevelRevision" ADD CONSTRAINT "RoadmapLevelRevision_sourceLevelDraftId_fkey" FOREIGN KEY ("sourceLevelDraftId") REFERENCES "DraftRoadmapLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoadmapLevelRevision" ADD CONSTRAINT "RoadmapLevelRevision_prerequisiteLevelRevisionId_fkey" FOREIGN KEY ("prerequisiteLevelRevisionId") REFERENCES "RoadmapLevelRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LessonRevision" ADD CONSTRAINT "LessonRevision_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LessonRevision" ADD CONSTRAINT "LessonRevision_sourceLessonDraftId_fkey" FOREIGN KEY ("sourceLessonDraftId") REFERENCES "DraftLesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LessonRevision" ADD CONSTRAINT "LessonRevision_levelRevisionId_fkey" FOREIGN KEY ("levelRevisionId") REFERENCES "RoadmapLevelRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentItemRevision" ADD CONSTRAINT "AssessmentItemRevision_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentItemRevision" ADD CONSTRAINT "AssessmentItemRevision_sourceAssessmentDraftId_fkey" FOREIGN KEY ("sourceAssessmentDraftId") REFERENCES "DraftAssessmentItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentItemRevision" ADD CONSTRAINT "AssessmentItemRevision_lessonRevisionId_fkey" FOREIGN KEY ("lessonRevisionId") REFERENCES "LessonRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentItemRevision" ADD CONSTRAINT "AssessmentItemRevision_levelRevisionId_fkey" FOREIGN KEY ("levelRevisionId") REFERENCES "RoadmapLevelRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentItemRevision" ADD CONSTRAINT "AssessmentItemRevision_datasetRevisionId_fkey" FOREIGN KEY ("datasetRevisionId") REFERENCES "SandboxDatasetRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentClueRevision" ADD CONSTRAINT "AssessmentClueRevision_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentClueRevision" ADD CONSTRAINT "AssessmentClueRevision_sourceAssessmentClueDraftId_fkey" FOREIGN KEY ("sourceAssessmentClueDraftId") REFERENCES "DraftAssessmentClue"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentClueRevision" ADD CONSTRAINT "AssessmentClueRevision_assessmentItemRevisionId_fkey" FOREIGN KEY ("assessmentItemRevisionId") REFERENCES "AssessmentItemRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxDatasetRevision" ADD CONSTRAINT "SandboxDatasetRevision_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxDatasetRevision" ADD CONSTRAINT "SandboxDatasetRevision_sourceDatasetDraftId_fkey" FOREIGN KEY ("sourceDatasetDraftId") REFERENCES "DraftSandboxDataset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectRevision" ADD CONSTRAINT "MiniProjectRevision_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectRevision" ADD CONSTRAINT "MiniProjectRevision_sourceMiniProjectDraftId_fkey" FOREIGN KEY ("sourceMiniProjectDraftId") REFERENCES "DraftMiniProject"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectRevision" ADD CONSTRAINT "MiniProjectRevision_levelRevisionId_fkey" FOREIGN KEY ("levelRevisionId") REFERENCES "RoadmapLevelRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectRevision" ADD CONSTRAINT "MiniProjectRevision_datasetRevisionId_fkey" FOREIGN KEY ("datasetRevisionId") REFERENCES "SandboxDatasetRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneRevision" ADD CONSTRAINT "CapstoneRevision_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneRevision" ADD CONSTRAINT "CapstoneRevision_sourceCapstoneDraftId_fkey" FOREIGN KEY ("sourceCapstoneDraftId") REFERENCES "DraftCapstone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneRevision" ADD CONSTRAINT "CapstoneRevision_levelRevisionId_fkey" FOREIGN KEY ("levelRevisionId") REFERENCES "RoadmapLevelRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneRevision" ADD CONSTRAINT "CapstoneRevision_datasetRevisionId_fkey" FOREIGN KEY ("datasetRevisionId") REFERENCES "SandboxDatasetRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RubricCriterionRevision" ADD CONSTRAINT "RubricCriterionRevision_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RubricCriterionRevision" ADD CONSTRAINT "RubricCriterionRevision_sourceRubricCriterionDraftId_fkey" FOREIGN KEY ("sourceRubricCriterionDraftId") REFERENCES "DraftRubricCriterion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RubricCriterionRevision" ADD CONSTRAINT "RubricCriterionRevision_miniProjectRevisionId_fkey" FOREIGN KEY ("miniProjectRevisionId") REFERENCES "MiniProjectRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RubricCriterionRevision" ADD CONSTRAINT "RubricCriterionRevision_capstoneRevisionId_fkey" FOREIGN KEY ("capstoneRevisionId") REFERENCES "CapstoneRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RestoreCodeRecord" ADD CONSTRAINT "RestoreCodeRecord_learnerId_fkey" FOREIGN KEY ("learnerId") REFERENCES "AnonymousLearner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentAttempt" ADD CONSTRAINT "AssessmentAttempt_learnerId_fkey" FOREIGN KEY ("learnerId") REFERENCES "AnonymousLearner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentAttempt" ADD CONSTRAINT "AssessmentAttempt_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentAttempt" ADD CONSTRAINT "AssessmentAttempt_assessmentItemRevisionId_fkey" FOREIGN KEY ("assessmentItemRevisionId") REFERENCES "AssessmentItemRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentAttemptClueReveal" ADD CONSTRAINT "AssessmentAttemptClueReveal_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "AssessmentAttempt"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AssessmentAttemptClueReveal" ADD CONSTRAINT "AssessmentAttemptClueReveal_clueRevisionId_fkey" FOREIGN KEY ("clueRevisionId") REFERENCES "AssessmentClueRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectSubmission" ADD CONSTRAINT "MiniProjectSubmission_learnerId_fkey" FOREIGN KEY ("learnerId") REFERENCES "AnonymousLearner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectSubmission" ADD CONSTRAINT "MiniProjectSubmission_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectSubmission" ADD CONSTRAINT "MiniProjectSubmission_miniProjectRevisionId_fkey" FOREIGN KEY ("miniProjectRevisionId") REFERENCES "MiniProjectRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectRubricScore" ADD CONSTRAINT "MiniProjectRubricScore_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "MiniProjectSubmission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MiniProjectRubricScore" ADD CONSTRAINT "MiniProjectRubricScore_rubricCriterionRevisionId_fkey" FOREIGN KEY ("rubricCriterionRevisionId") REFERENCES "RubricCriterionRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneSubmission" ADD CONSTRAINT "CapstoneSubmission_learnerId_fkey" FOREIGN KEY ("learnerId") REFERENCES "AnonymousLearner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneSubmission" ADD CONSTRAINT "CapstoneSubmission_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneSubmission" ADD CONSTRAINT "CapstoneSubmission_capstoneRevisionId_fkey" FOREIGN KEY ("capstoneRevisionId") REFERENCES "CapstoneRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneRubricScore" ADD CONSTRAINT "CapstoneRubricScore_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "CapstoneSubmission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneRubricScore" ADD CONSTRAINT "CapstoneRubricScore_rubricCriterionRevisionId_fkey" FOREIGN KEY ("rubricCriterionRevisionId") REFERENCES "RubricCriterionRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgressSnapshot" ADD CONSTRAINT "ProgressSnapshot_learnerId_fkey" FOREIGN KEY ("learnerId") REFERENCES "AnonymousLearner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgressSnapshot" ADD CONSTRAINT "ProgressSnapshot_activePublishedRevisionId_fkey" FOREIGN KEY ("activePublishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgressSnapshot" ADD CONSTRAINT "ProgressSnapshot_lastVisitedLevelRevisionId_fkey" FOREIGN KEY ("lastVisitedLevelRevisionId") REFERENCES "RoadmapLevelRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgressSnapshot" ADD CONSTRAINT "ProgressSnapshot_lastVisitedLessonRevisionId_fkey" FOREIGN KEY ("lastVisitedLessonRevisionId") REFERENCES "LessonRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgressSnapshot" ADD CONSTRAINT "ProgressSnapshot_latestAssessmentAttemptId_fkey" FOREIGN KEY ("latestAssessmentAttemptId") REFERENCES "AssessmentAttempt"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgressSnapshot" ADD CONSTRAINT "ProgressSnapshot_latestMiniProjectSubmissionId_fkey" FOREIGN KEY ("latestMiniProjectSubmissionId") REFERENCES "MiniProjectSubmission"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgressSnapshot" ADD CONSTRAINT "ProgressSnapshot_latestCapstoneSubmissionId_fkey" FOREIGN KEY ("latestCapstoneSubmissionId") REFERENCES "CapstoneSubmission"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProgressSnapshot" ADD CONSTRAINT "ProgressSnapshot_latestSandboxSessionId_fkey" FOREIGN KEY ("latestSandboxSessionId") REFERENCES "SandboxSession"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxSession" ADD CONSTRAINT "SandboxSession_learnerId_fkey" FOREIGN KEY ("learnerId") REFERENCES "AnonymousLearner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxSession" ADD CONSTRAINT "SandboxSession_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxSession" ADD CONSTRAINT "SandboxSession_datasetRevisionId_fkey" FOREIGN KEY ("datasetRevisionId") REFERENCES "SandboxDatasetRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxAuditLog" ADD CONSTRAINT "SandboxAuditLog_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "SandboxSession"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxAuditLog" ADD CONSTRAINT "SandboxAuditLog_learnerId_fkey" FOREIGN KEY ("learnerId") REFERENCES "AnonymousLearner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxAuditLog" ADD CONSTRAINT "SandboxAuditLog_publishedRevisionId_fkey" FOREIGN KEY ("publishedRevisionId") REFERENCES "PublishedRevision"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxAuditLog" ADD CONSTRAINT "SandboxAuditLog_datasetRevisionId_fkey" FOREIGN KEY ("datasetRevisionId") REFERENCES "SandboxDatasetRevision"("id") ON DELETE SET NULL ON UPDATE CASCADE;
