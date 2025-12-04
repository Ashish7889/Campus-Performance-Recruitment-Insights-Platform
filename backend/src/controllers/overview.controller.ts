import { Request, Response, NextFunction } from 'express';
import { prisma } from '../prisma/client';

export const getOverview = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const overview = await prisma.prePlacementOverview.findFirst();
    res.json({ content: overview?.content || 'No overview available.' });
  } catch (err) {
    next(err);
  }
};
