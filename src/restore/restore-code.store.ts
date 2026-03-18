import { Injectable } from '@nestjs/common';
import { RestoreCodeRecord, RestoreCodeStatus } from '@prisma/client';
import { createHash } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';

export const DEFAULT_RESTORE_CODE_GROUPED_FORMAT = 'XXXX-XXXX-XXXX-XXXX';
export const DEFAULT_RESTORE_CODE_SEGMENT_LENGTH = 4;
export const DEFAULT_RESTORE_CODE_SEGMENT_COUNT = 4;
export const DEFAULT_FAILED_LOOKUP_LIMIT = 3;

export interface IssueRestoreCodeRecordInput {
  learnerId: string;
  restoreCode: string;
  groupedFormat?: string;
  segmentLength?: number;
  segmentCount?: number;
  issuedAt?: Date;
}

export interface LookupRestoreCodeRecordInput {
  learnerId: string;
  restoreCode: string;
  failedLookupLimit?: number;
  lookedUpAt?: Date;
}

interface RestoreCodeLookupBaseResult {
  failedLookupLimit: number;
  record: RestoreCodeRecord;
}

export type RestoreCodeLookupResult =
  | {
      outcome: 'missing';
      failedLookupLimit: number;
    }
  | ({
      outcome: 'success';
    } & RestoreCodeLookupBaseResult)
  | ({
      outcome: 'invalid';
      attemptsRemaining: number;
    } & RestoreCodeLookupBaseResult)
  | ({
      outcome: 'rate_limited';
    } & RestoreCodeLookupBaseResult);

export function normalizeRestoreCode(restoreCode: string): string {
  const normalized = restoreCode
    .trim()
    .replace(/[^A-Za-z0-9]/g, '')
    .toUpperCase();

  if (!normalized) {
    throw new Error(
      'Restore code must contain at least one alphanumeric character',
    );
  }

  return normalized;
}

export function hashRestoreCode(restoreCode: string): string {
  return createHash('sha256')
    .update(normalizeRestoreCode(restoreCode), 'utf8')
    .digest('hex');
}

@Injectable()
export class RestoreCodeStore {
  constructor(private readonly prisma: PrismaService) {}

  async issueRestoreCodeRecord(
    input: IssueRestoreCodeRecordInput,
  ): Promise<RestoreCodeRecord> {
    return this.prisma.restoreCodeRecord.create({
      data: {
        learnerId: input.learnerId,
        restoreCodeHash: hashRestoreCode(input.restoreCode),
        groupedFormat:
          input.groupedFormat ?? DEFAULT_RESTORE_CODE_GROUPED_FORMAT,
        segmentLength:
          input.segmentLength ?? DEFAULT_RESTORE_CODE_SEGMENT_LENGTH,
        segmentCount: input.segmentCount ?? DEFAULT_RESTORE_CODE_SEGMENT_COUNT,
        issuedAt: input.issuedAt,
      },
    });
  }

  async lookupActiveRestoreCodeRecord(
    input: LookupRestoreCodeRecordInput,
  ): Promise<RestoreCodeLookupResult> {
    const failedLookupLimit =
      input.failedLookupLimit ?? DEFAULT_FAILED_LOOKUP_LIMIT;
    const lookedUpAt = input.lookedUpAt ?? new Date();

    return this.prisma.$transaction(async (tx) => {
      const activeRecord = await tx.restoreCodeRecord.findFirst({
        where: {
          learnerId: input.learnerId,
          status: RestoreCodeStatus.ACTIVE,
        },
        orderBy: [{ issuedAt: 'desc' }],
      });

      if (!activeRecord) {
        return {
          outcome: 'missing',
          failedLookupLimit,
        };
      }

      if (activeRecord.failedLookupCount >= failedLookupLimit) {
        return {
          outcome: 'rate_limited',
          failedLookupLimit,
          record: activeRecord,
        };
      }

      if (activeRecord.restoreCodeHash !== hashRestoreCode(input.restoreCode)) {
        const failedRecord = await tx.restoreCodeRecord.update({
          where: { id: activeRecord.id },
          data: {
            failedLookupCount: { increment: 1 },
            lastFailedLookupAt: lookedUpAt,
          },
        });

        if (failedRecord.failedLookupCount >= failedLookupLimit) {
          return {
            outcome: 'rate_limited',
            failedLookupLimit,
            record: failedRecord,
          };
        }

        return {
          outcome: 'invalid',
          failedLookupLimit,
          attemptsRemaining: failedLookupLimit - failedRecord.failedLookupCount,
          record: failedRecord,
        };
      }

      const successfulRecord = await tx.restoreCodeRecord.update({
        where: { id: activeRecord.id },
        data: {
          failedLookupCount: 0,
          lastSuccessfulLookupAt: lookedUpAt,
        },
      });

      return {
        outcome: 'success',
        failedLookupLimit,
        record: successfulRecord,
      };
    });
  }
}
