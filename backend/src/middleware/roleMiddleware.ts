import { NextFunction, Response } from 'express';
import { AuthRequest } from './authMiddleware';
import { UserRole } from '../utils/jwt';

export const requireRole = (roles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};
