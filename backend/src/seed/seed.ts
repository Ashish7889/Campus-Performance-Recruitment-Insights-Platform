import fs from 'fs';
import path from 'path';

import { prisma } from '../prisma/client';
import { hashPassword } from '../utils/password';

const run = async () => {
  console.log('Seeding SQLite database...');

  const seedDataPath = path.join(__dirname, 'seedData.json');
  if (fs.existsSync(seedDataPath)) {
    const seed = JSON.parse(fs.readFileSync(seedDataPath, 'utf-8'));

    const passwordHash = await hashPassword(seed.admin.password);
    await prisma.user.upsert({
      where: { email: seed.admin.email },
      update: {
        passwordHash,
        name: seed.admin.name,
        role: 'admin'
      },
      create: {
        email: seed.admin.email,
        passwordHash,
        name: seed.admin.name,
        role: 'admin'
      }
    });
    console.log('Upserted admin user');
  }

  const overviewExists = await prisma.prePlacementOverview.findFirst();
  if (!overviewExists) {
    await prisma.prePlacementOverview.create({
      data: {
        content:
          'Welcome to the Campus Performance & Recruitment Insights Platform. This overview can be updated by admins.'
      }
    });
    console.log('Created initial pre-placement overview');
  }

  const smartCsv = path.join(__dirname, 'sampleSmartTest.csv');
  if (fs.existsSync(smartCsv)) {
    const lines = fs.readFileSync(smartCsv, 'utf-8').trim().split(/\r?\n/).slice(1);
    for (const line of lines) {
      const [email, name, department, batch, rollNumber, scoreStr, maxScoreStr] = line.split(',');
      let student = await prisma.studentProfile.findUnique({ where: { rollNumber } });
      if (!student) {
        student = await prisma.studentProfile.create({
          data: {
            department,
            batch,
            rollNumber
          }
        });
      }
      await prisma.testResult.create({
        data: {
          studentId: student.id,
          testType: 'smart',
          score: Number(scoreStr),
          maxScore: Number(maxScoreStr),
          passed: Number(scoreStr) >= 60,
          department,
          batch,
          recommendationTags: ''
        }
      });
    }
    console.log('Seeded Smart Test data');
  }

  const deepCsv = path.join(__dirname, 'sampleDeepDiveTest.csv');
  if (fs.existsSync(deepCsv)) {
    const lines = fs.readFileSync(deepCsv, 'utf-8').trim().split(/\r?\n/).slice(1);
    for (const line of lines) {
      const [email, name, department, batch, rollNumber, scoreStr, maxScoreStr, tagsStr] =
        line.split(',');
      let student = await prisma.studentProfile.findUnique({ where: { rollNumber } });
      if (!student) {
        student = await prisma.studentProfile.create({
          data: {
            department,
            batch,
            rollNumber
          }
        });
      }
      await prisma.testResult.create({
        data: {
          studentId: student.id,
          testType: 'deepDive',
          score: Number(scoreStr),
          maxScore: Number(maxScoreStr),
          passed: true,
          department,
          batch,
          recommendationTags: tagsStr || ''
        }
      });
    }

    const sorted = await prisma.testResult.findMany({
      where: { testType: 'deepDive' },
      orderBy: { score: 'asc' }
    });
    const n = sorted.length;
    for (let i = 0; i < n; i++) {
      const percentile = Math.round(((i + 1) / n) * 100);
      await prisma.testResult.update({
        where: { id: sorted[i].id },
        data: { percentile }
      });
    }

    console.log('Seeded Deep Dive Test data');
  }

  console.log('Seed complete.');
  await prisma.$disconnect();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
