import { Router } from 'express';
import { authMiddleware, authorize } from '../middleware/auth.js';
import * as TenantCtrl from '../controllers/tenant.controller.js';
import { Ledger } from '../models/Schema.js';

const router = Router();

[cite_start]// Ownership Credits Endpoints [cite: 30]
router.get('/tenants/me', authMiddleware, authorize(['tenant']), TenantCtrl.getMyProfile);
router.post('/tenants/redeem', authMiddleware, authorize(['tenant']), TenantCtrl.redeemCredits);

[cite_start]// Ledger History 
router.get('/tenants/:id/credits/ledger', authMiddleware, async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const query: any = { orgId: req.user!.orgId };

  [cite_start]// Scoping: Tenants see only self, others see org-wide [cite: 33]
  if (req.user!.role === 'tenant') {
    query.userId = req.user!.userId;
  } else {
    query.tenantId = req.params.id;
  }

  const history = await Ledger.find(query)
    .sort({ createdAt: -1 })
    .limit(Number(limit))
    .skip((Number(page) - 1) * Number(limit));
    
  res.json(history);
});

export default router;