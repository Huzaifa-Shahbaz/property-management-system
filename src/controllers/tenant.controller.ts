import { Request, Response } from 'express';
import { TenantProfile, Ledger } from '../models/Schema.js';
import { getBalance } from '../services/ledger.service.js';

export const getMyProfile = async (req: Request, res: Response) => {
  const profile = await TenantProfile.findOne({ 
    userId: req.user!.userId, 
    orgId: req.user!.orgId 
  }).populate('unitId'); [cite_start]// Requirement [cite: 29]
  
  if (!profile) return res.status(404).json({ error: 'Tenant profile not found' });
  res.json(profile);
};

export const redeemCredits = async (req: Request, res: Response) => {
  const { amount } = req.body;
  const tenant = await TenantProfile.findOne({ userId: req.user!.userId, orgId: req.user!.orgId });

  if (!tenant) return res.status(404).json({ error: 'Profile not found' });

  const currentBalance = await getBalance(tenant._id.toString(), req.user!.orgId);
  
  [cite_start]// Rule: Only redeem up to computed balance [cite: 37]
  if (currentBalance < amount) {
    return res.status(400).json({ error: 'Insufficient credit balance' });
  }

  const txn = await Ledger.create({
    orgId: req.user!.orgId,
    tenantId: tenant._id,
    unitId: tenant.unitId,
    type: 'REDEEM',
    amount
  });
  res.status(201).json(txn);
};