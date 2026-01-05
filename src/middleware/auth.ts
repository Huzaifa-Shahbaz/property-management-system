import { Request, Response, NextFunction } from 'express';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const userId = req.headers['x-user-id'] as string;
  const orgId = req.headers['x-org-id'] as string;
  const role = req.headers['x-role'] as 'tenant' | 'landlord' | 'admin';

  if (!userId || !orgId || !role) {
    return res.status(401).json({ error: 'Missing auth headers' });
  }

  req.user = { userId, orgId, role };
  next();
};

export const authorize = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user!.role)) {
      return res.status(403).json({ error: 'Forbidden: Insufficient permissions' });
    }
    next();
  };
};