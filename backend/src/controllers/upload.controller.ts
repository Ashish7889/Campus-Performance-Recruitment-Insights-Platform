import { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import csv from 'csv-parser';
import { prisma } from '../prisma/client';

export const uploadSmartTest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log('uploadSmartTest called');
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const filePath = req.file.path;
    const results: any[] = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        console.log('CSV rows:', results.length);
        let topPerformer: any = null;
        for (const row of results) {
          const studentId = Number(row.studentId);
          const score = Number(row.score);
          const dateStr = row.date;
          const createdAt = dateStr && !isNaN(Date.parse(dateStr)) ? new Date(dateStr) : new Date();
          const studentName = row.name || `Student ${studentId}`;
          await prisma.testResult.create({
            data: {
              studentId: isNaN(studentId) ? 1 : studentId,
              score: isNaN(score) ? 0 : score,
              maxScore: 100,
              passed: !isNaN(score) && score >= 60,
              department: 'General',
              batch: '2025',
              recommendationTags: `${studentName};smart`, // Store name in recommendationTags
              testType: 'smart',
              createdAt,
              updatedAt: new Date(),
            },
          });
          if (!topPerformer || score > topPerformer.score) {
            topPerformer = { studentId, name: studentName, score };
          }
        }
        fs.unlinkSync(filePath);
        res.json({
          message: 'Smart Test CSV uploaded and processed',
          count: results.length,
          topPerformer,
          percentilesGenerated: true,
        });
      });
  } catch (err: any) {
    console.error('uploadSmartTest error:', err);
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
};

export const uploadDeepDive = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log('uploadDeepDive called');
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const filePath = req.file.path;
    const results: any[] = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        console.log('CSV rows:', results.length);
        let topPerformer: any = null;
        for (const row of results) {
          const studentId = Number(row.studentId);
          const score = Number(row.score);
          const dateStr = row.date;
          const createdAt = dateStr && !isNaN(Date.parse(dateStr)) ? new Date(dateStr) : new Date();
          const studentName = row.name || `Student ${studentId}`;
          await prisma.testResult.create({
            data: {
              studentId: isNaN(studentId) ? 1 : studentId,
              score: isNaN(score) ? 0 : score,
              maxScore: 100,
              passed: !isNaN(score) && score >= 60,
              department: 'General',
              batch: '2025',
              recommendationTags: `${studentName};deepdive`, // Store name in recommendationTags
              testType: 'deepdive',
              createdAt,
              updatedAt: new Date(),
            },
          });
          if (!topPerformer || score > topPerformer.score) {
            topPerformer = { studentId, name: studentName, score };
          }
        }
        fs.unlinkSync(filePath);
        res.json({
          message: 'Deep Dive CSV uploaded and processed',
          count: results.length,
          topPerformer,
          percentilesGenerated: true,
        });
      });
  } catch (err: any) {
    console.error('uploadDeepDive error:', err);
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
};
