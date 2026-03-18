import { API_CONTRACT_VERSION } from '../rules';

export class AdminContractMetadataDto {
  readonly contractVersion: typeof API_CONTRACT_VERSION = API_CONTRACT_VERSION;
}

export class AdminPublishRevisionRequestDto extends AdminContractMetadataDto {
  readonly draftId!: string;
  readonly publishedByAdminId!: string;
  readonly publishNotes?: string;
}

export class AdminPublishRevisionResponseDto extends AdminContractMetadataDto {
  readonly publishedRevisionId!: string;
  readonly priorPublishedRevisionId?: string;
  readonly immutableSnapshotCreated!: boolean;
  readonly learnerVisibleAt!: string;
}

export class AdminRevisionRulesSnapshotDto extends AdminContractMetadataDto {
  readonly cluePenaltyPerUse!: number;
  readonly maxCluesPerItem!: number;
  readonly lessonExamPassThreshold!: number;
  readonly examRetryCapPerPublishedRevision!: number;
  readonly capstoneCompletionThreshold!: number;
}
