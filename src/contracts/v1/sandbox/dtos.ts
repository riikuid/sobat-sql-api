import { API_CONTRACT_VERSION } from '../rules';

export const sandboxFailureReasons = [
  'statement_not_allowed',
  'result_row_cap_exceeded',
  'statement_timeout',
  'session_cap_reached',
] as const;

export type SandboxFailureReason = (typeof sandboxFailureReasons)[number];

export class SandboxContractMetadataDto {
  readonly contractVersion: typeof API_CONTRACT_VERSION = API_CONTRACT_VERSION;
}

export class SandboxSessionOpenRequestDto extends SandboxContractMetadataDto {
  readonly learnerId!: string;
  readonly publishedRevisionId!: string;
}

export class SandboxSessionOpenResponseDto extends SandboxContractMetadataDto {
  readonly sessionId!: string;
  readonly publishedRevisionId!: string;
  readonly statementTimeoutMs!: number;
  readonly rowCap!: number;
  readonly maxConcurrentSessions!: number;
}

export class SandboxQueryRequestDto extends SandboxContractMetadataDto {
  readonly sessionId!: string;
  readonly sql!: string;
}

export class SandboxQueryResponseDto extends SandboxContractMetadataDto {
  readonly sessionId!: string;
  readonly rowCount!: number;
  readonly rowCap!: number;
  readonly timedOut!: boolean;
  readonly failureReason?: SandboxFailureReason;
}
