export type Role = 'tenant' | 'landlord' | 'admin';

export interface AuthUser {
  userId: string;
  orgId: string;
  role: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}