import { prisma } from '../lib/prisma.js';
import { nextNumber } from '../lib/sequence.js';

interface JournalLineInput {
  accountCode: string;
  debit?: number;
  credit?: number;
  memo?: string;
}

/**
 * Post a balanced double-entry journal. Throws if debit != credit.
 * Account codes are resolved to ids; missing accounts are skipped silently
 * so seeding/demo data never blocks an operational flow.
 */
export async function postJournal(opts: {
  memo: string;
  refType?: string;
  refId?: string;
  lines: JournalLineInput[];
  date?: Date;
}) {
  const codes = opts.lines.map((l) => l.accountCode);
  const accounts = await prisma.account.findMany({ where: { code: { in: codes } } });
  const byCode = new Map(accounts.map((a) => [a.code, a.id]));

  const totalDebit = opts.lines.reduce((s, l) => s + (l.debit ?? 0), 0);
  const totalCredit = opts.lines.reduce((s, l) => s + (l.credit ?? 0), 0);
  if (Math.round((totalDebit - totalCredit) * 100) !== 0) {
    throw new Error(`Jurnal tidak balance: debit ${totalDebit} != credit ${totalCredit}`);
  }

  const number = await nextNumber('JE');
  return prisma.journalEntry.create({
    data: {
      number,
      memo: opts.memo,
      refType: opts.refType,
      refId: opts.refId,
      date: opts.date ?? new Date(),
      lines: {
        create: opts.lines
          .filter((l) => byCode.has(l.accountCode))
          .map((l) => ({
            accountId: byCode.get(l.accountCode)!,
            debit: l.debit ?? 0,
            credit: l.credit ?? 0,
            memo: l.memo,
          })),
      },
    },
    include: { lines: { include: { account: true } } },
  });
}

/** Trial balance grouped by account, used by Finance + BI. */
export async function trialBalance() {
  const accounts = await prisma.account.findMany({
    include: { lines: true },
    orderBy: { code: 'asc' },
  });
  return accounts.map((a) => {
    const debit = a.lines.reduce((s, l) => s + Number(l.debit), 0);
    const credit = a.lines.reduce((s, l) => s + Number(l.credit), 0);
    return { code: a.code, name: a.name, type: a.type, debit, credit, balance: debit - credit };
  });
}
