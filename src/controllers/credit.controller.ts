import { Request, Response } from 'express';
import { Ledger, TenantProfile } from '../models/Schema';
import { calculateBalance } from '../services/ledger.service';

export const earnCredits = async (req: Request, res: Response) => {
  const { amount, memo } = req.body;
  const tenant = await TenantProfile.findOne({ _id: req.params.id, orgId: req.user!.orgId });
  
  if (!tenant) return res.status(404).json({ error: 'Tenant not found' });

  const txn = await Ledger.create({
    orgId: req.user!.orgId,
    tenantId: tenant._id,
    unitId: tenant.unitId,
    type: 'EARN',
    amount,
    memo
  });
  res.status(201).json(txn);
};

export const redeemCredits = async (req: Request, res: Response) => {
  const { amount } = req.body;
  const tenantId = req.user!.role === 'tenant' ? 
    (await TenantProfile.findOne({ userId: req.user!.userId }))?._id : req.params.id;

  const balance = await calculateBalance(tenantId.toString(), req.user!.orgId);
  if (balance < amount) return res.status(400).json({ error: 'Insufficient balance' });

  const txn = await Ledger.create({
    orgId: req.user!.orgId,
    tenantId,
    type: 'REDEEM',
    amount,
    unitId: (await TenantProfile.findById(tenantId))?.unitId
  });
  res.status(201).json(txn);
};