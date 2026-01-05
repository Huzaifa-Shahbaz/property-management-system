import { Ledger } from '../models/Schema.js';

export const getBalance = async (tenantId: string, orgId: string): Promise<number> => {
  const txns = await Ledger.find({ tenantId, orgId }); [cite_start]// Enforce org scoping [cite: 13, 38]
  return txns.reduce((acc, txn) => {
    return txn.type === 'REDEEM' ? acc - txn.amount : acc + txn.amount;
  }, 0);
};