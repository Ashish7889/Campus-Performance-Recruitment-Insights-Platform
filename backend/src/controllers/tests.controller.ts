import { Request, Response, NextFunction } from 'express';
import { prisma } from '../prisma/client';

export const getSmartStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const passCutoff = parseInt((req.query.passCutoff as string) ?? '60', 10);
    const all = await prisma.testResult.findMany({ where: { testType: 'smart' } });
    const total = all.length;
    const avgScore = total ? all.reduce((sum, r) => sum + r.score, 0) / total : 0;
    const passed = all.filter(r => r.score >= passCutoff).length;
    const failed = total - passed;
    res.json({ total, avgScore, passed, failed, passCutoff });
  } catch (err) {
    next(err);
  }
};

export const getDeepDiveStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const passCutoff = parseInt((req.query.passCutoff as string) ?? '60', 10);
    const all = await prisma.testResult.findMany({ where: { testType: 'deepdive' } });
    const total = all.length;
    const avgScore = total ? all.reduce((sum, r) => sum + r.score, 0) / total : 0;
    const passed = all.filter(r => r.score >= passCutoff).length;
    const failed = total - passed;
    res.json({ total, avgScore, passed, failed, passCutoff });
  } catch (err) {
    next(err);
  }
};
