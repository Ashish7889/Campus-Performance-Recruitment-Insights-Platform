import { Request, Response } from 'express';
import { prisma } from '../prisma/client';

export const getLeaderboard = async (req: Request, res: Response) => {
  const results = await prisma.testResult.findMany({
    where: { testType: { in: ['smart', 'deepdive'] } },
    orderBy: { score: 'desc' },
  });

  const leaderboard = results
    .map((r, i) => {
      // Extract name from recommendationTags (format: "Name;tag")
      const parts = r.recommendationTags.split(';');
      const name = parts[0] || `Student ${r.studentId}`;
      return {
        rank: i + 1,
        studentId: r.studentId,
        name,
        score: r.score,
        badge:
          r.score >= 90
            ? 'Gold'
            : r.score >= 80
            ? 'Silver'
            : r.score >= 70
            ? 'Bronze'
            : 'Participated',
      };
    })
    .slice(0, 20);

  res.json(leaderboard);
};
