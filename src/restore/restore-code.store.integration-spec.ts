import { TestingModule, Test } from '@nestjs/testing';
import { AnonymousLearner } from '@prisma/client';
import { PrismaModule } from '../prisma/prisma.module';
import { PrismaService } from '../prisma/prisma.service';
import { RestoreCodeModule } from './restore-code.module';
import {
  DEFAULT_FAILED_LOOKUP_LIMIT,
  RestoreCodeStore,
  hashRestoreCode,
} from './restore-code.store';

describe('RestoreCodeStore integration', () => {
  let moduleRef: TestingModule;
  let prisma: PrismaService;
  let store: RestoreCodeStore;
  let learnerIds: string[];

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [PrismaModule, RestoreCodeModule],
    }).compile();

    prisma = moduleRef.get(PrismaService);
    store = moduleRef.get(RestoreCodeStore);
  });

  beforeEach(() => {
    learnerIds = [];
  });

  afterEach(async () => {
    if (learnerIds.length === 0) {
      return;
    }

    await prisma.restoreCodeRecord.deleteMany({
      where: { learnerId: { in: learnerIds } },
    });
    await prisma.anonymousLearner.deleteMany({
      where: { id: { in: learnerIds } },
    });
  });

  afterAll(async () => {
    await moduleRef.close();
    await prisma.$disconnect();
  });

  it('hashes restore codes before persistence', async () => {
    const learner = await createAnonymousLearner();
    const restoreCode = 'ABCD-EFGH-IJKL-MNOP';

    const record = await store.issueRestoreCodeRecord({
      learnerId: learner.id,
      restoreCode,
    });
    const persistedRecord = await prisma.restoreCodeRecord.findUniqueOrThrow({
      where: { id: record.id },
    });

    expect(record.restoreCodeHash).toBe(hashRestoreCode(restoreCode));
    expect(persistedRecord.restoreCodeHash).toBe(hashRestoreCode(restoreCode));
    expect(persistedRecord.restoreCodeHash).not.toBe(restoreCode);
    expect(persistedRecord.restoreCodeHash).toHaveLength(64);
  });

  it('tracks invalid lookups and rate-limits the record after the threshold', async () => {
    const learner = await createAnonymousLearner();
    const restoreCode = 'QWER-TYUI-ASDF-GHJK';
    const firstFailedAt = new Date('2026-03-18T01:00:00.000Z');
    const secondFailedAt = new Date('2026-03-18T01:01:00.000Z');
    const thirdFailedAt = new Date('2026-03-18T01:02:00.000Z');

    const record = await store.issueRestoreCodeRecord({
      learnerId: learner.id,
      restoreCode,
    });

    const firstLookup = await store.lookupActiveRestoreCodeRecord({
      learnerId: learner.id,
      restoreCode: 'WRNG-WRNG-WRNG-WRNG',
      lookedUpAt: firstFailedAt,
    });
    const secondLookup = await store.lookupActiveRestoreCodeRecord({
      learnerId: learner.id,
      restoreCode: 'MISS-MISS-MISS-MISS',
      lookedUpAt: secondFailedAt,
    });
    const thirdLookup = await store.lookupActiveRestoreCodeRecord({
      learnerId: learner.id,
      restoreCode: 'FAIL-FAIL-FAIL-FAIL',
      lookedUpAt: thirdFailedAt,
    });
    const blockedLookup = await store.lookupActiveRestoreCodeRecord({
      learnerId: learner.id,
      restoreCode,
    });
    const persistedRecord = await prisma.restoreCodeRecord.findUniqueOrThrow({
      where: { id: record.id },
    });

    expect(firstLookup).toMatchObject({
      outcome: 'invalid',
      failedLookupLimit: DEFAULT_FAILED_LOOKUP_LIMIT,
      attemptsRemaining: 2,
      record: {
        id: record.id,
        failedLookupCount: 1,
        lastFailedLookupAt: firstFailedAt,
      },
    });
    expect(secondLookup).toMatchObject({
      outcome: 'invalid',
      failedLookupLimit: DEFAULT_FAILED_LOOKUP_LIMIT,
      attemptsRemaining: 1,
      record: {
        id: record.id,
        failedLookupCount: 2,
        lastFailedLookupAt: secondFailedAt,
      },
    });
    expect(thirdLookup).toMatchObject({
      outcome: 'rate_limited',
      failedLookupLimit: DEFAULT_FAILED_LOOKUP_LIMIT,
      record: {
        id: record.id,
        failedLookupCount: 3,
        lastFailedLookupAt: thirdFailedAt,
      },
    });
    expect(blockedLookup).toMatchObject({
      outcome: 'rate_limited',
      failedLookupLimit: DEFAULT_FAILED_LOOKUP_LIMIT,
      record: {
        id: record.id,
        failedLookupCount: 3,
      },
    });
    expect(persistedRecord.failedLookupCount).toBe(DEFAULT_FAILED_LOOKUP_LIMIT);
    expect(persistedRecord.lastFailedLookupAt).toEqual(thirdFailedAt);
    expect(persistedRecord.lastSuccessfulLookupAt).toBeNull();
  });

  async function createAnonymousLearner(): Promise<AnonymousLearner> {
    const learner = await prisma.anonymousLearner.create({ data: {} });

    learnerIds.push(learner.id);

    return learner;
  }
});
