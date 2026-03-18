import { API_CONTRACT_VERSION } from '../rules';

export class LearnerContractMetadataDto {
  readonly contractVersion: typeof API_CONTRACT_VERSION = API_CONTRACT_VERSION;
}

export class LearnerAssessmentAttemptRequestDto extends LearnerContractMetadataDto {
  readonly learnerId!: string;
  readonly publishedRevisionId!: string;
  readonly assessmentItemId!: string;
  readonly clueUsages!: number;
  readonly submittedAnswerSql!: string;
}

export class LearnerAssessmentAttemptResultDto extends LearnerContractMetadataDto {
  readonly attemptId!: string;
  readonly publishedRevisionId!: string;
  readonly cluePenaltyPerUse!: number;
  readonly maxCluesPerItem!: number;
  readonly clueUsages!: number;
  readonly passThreshold!: number;
  readonly finalScore!: number;
  readonly passed!: boolean;
}

export class LearnerExamAttemptWindowDto extends LearnerContractMetadataDto {
  readonly learnerId!: string;
  readonly publishedRevisionId!: string;
  readonly retryCap!: number;
  readonly retriesUsed!: number;
  readonly passThreshold!: number;
}

export class LearnerCapstoneProgressDto extends LearnerContractMetadataDto {
  readonly learnerId!: string;
  readonly publishedRevisionId!: string;
  readonly completionThreshold!: number;
  readonly latestRubricScore!: number;
  readonly completed!: boolean;
}
