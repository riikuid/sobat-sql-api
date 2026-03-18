import { API_CONTRACT_VERSION } from '../rules';

export class RestoreContractMetadataDto {
  readonly contractVersion: typeof API_CONTRACT_VERSION = API_CONTRACT_VERSION;
}

export class IssueRestoreCodeResponseDto extends RestoreContractMetadataDto {
  readonly learnerId!: string;
  readonly restoreCode!: string;
  readonly groupedFormat!: string;
  readonly segmentLength!: number;
  readonly segmentCount!: number;
  readonly issuedAt!: string;
}

export class RestoreProgressRequestDto extends RestoreContractMetadataDto {
  readonly restoreCode!: string;
}

export class RestoreProgressResponseDto extends RestoreContractMetadataDto {
  readonly learnerId!: string;
  readonly restoredAt!: string;
  readonly activePublishedRevisionId!: string;
}
