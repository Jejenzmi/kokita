import { prisma } from './prisma.js';

const DEFAULT_PREFIX: Record<string, string> = {
  PR: 'PR', PO: 'PO', GRN: 'GRN', WO: 'WO', SO: 'SO', QUO: 'QUO',
  INV: 'INV', JE: 'JE', PAY: 'PAY', SHP: 'SHP', QC: 'QC', MO: 'MO',
  OPN: 'OPN', RCL: 'RCL', WST: 'WST', PRL: 'PRL', CMP: 'CMP', MI: 'MI',
};

/** Generate a human-readable sequential document number, e.g. PO-2026-000123 */
export async function nextNumber(key: string): Promise<string> {
  const prefix = DEFAULT_PREFIX[key] ?? key;
  const seq = await prisma.numberSequence.upsert({
    where: { key },
    update: { nextValue: { increment: 1 } },
    create: { key, prefix, nextValue: 2 },
  });
  const value = seq.nextValue - 1; // value used for this call
  const year = new Date().getFullYear();
  return `${prefix}-${year}-${String(value).padStart(6, '0')}`;
}
