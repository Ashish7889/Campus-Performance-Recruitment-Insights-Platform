"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const client_1 = require("../prisma/client");
const password_1 = require("../utils/password");
const run = async () => {
    console.log('Seeding SQLite database...');
    const seedDataPath = path_1.default.join(__dirname, 'seedData.json');
    if (fs_1.default.existsSync(seedDataPath)) {
        const seed = JSON.parse(fs_1.default.readFileSync(seedDataPath, 'utf-8'));
        const passwordHash = await (0, password_1.hashPassword)(seed.admin.password);
        await client_1.prisma.user.upsert({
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
    const overviewExists = await client_1.prisma.prePlacementOverview.findFirst();
    if (!overviewExists) {
        await client_1.prisma.prePlacementOverview.create({
            data: {
                content: 'Welcome to the Campus Performance & Recruitment Insights Platform. This overview can be updated by admins.'
            }
        });
        console.log('Created initial pre-placement overview');
    }
    const smartCsv = path_1.default.join(__dirname, 'sampleSmartTest.csv');
    if (fs_1.default.existsSync(smartCsv)) {
        const lines = fs_1.default.readFileSync(smartCsv, 'utf-8').trim().split(/\r?\n/).slice(1);
        for (const line of lines) {
            const [email, name, department, batch, rollNumber, scoreStr, maxScoreStr] = line.split(',');
            let student = await client_1.prisma.studentProfile.findUnique({ where: { rollNumber } });
            if (!student) {
                student = await client_1.prisma.studentProfile.create({
                    data: {
                        department,
                        batch,
                        rollNumber
                    }
                });
            }
            await client_1.prisma.testResult.create({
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
    const deepCsv = path_1.default.join(__dirname, 'sampleDeepDiveTest.csv');
    if (fs_1.default.existsSync(deepCsv)) {
        const lines = fs_1.default.readFileSync(deepCsv, 'utf-8').trim().split(/\r?\n/).slice(1);
        for (const line of lines) {
            const [email, name, department, batch, rollNumber, scoreStr, maxScoreStr, tagsStr] = line.split(',');
            let student = await client_1.prisma.studentProfile.findUnique({ where: { rollNumber } });
            if (!student) {
                student = await client_1.prisma.studentProfile.create({
                    data: {
                        department,
                        batch,
                        rollNumber
                    }
                });
            }
            await client_1.prisma.testResult.create({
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
        const sorted = await client_1.prisma.testResult.findMany({
            where: { testType: 'deepDive' },
            orderBy: { score: 'asc' }
        });
        const n = sorted.length;
        for (let i = 0; i < n; i++) {
            const percentile = Math.round(((i + 1) / n) * 100);
            await client_1.prisma.testResult.update({
                where: { id: sorted[i].id },
                data: { percentile }
            });
        }
        console.log('Seeded Deep Dive Test data');
    }
    console.log('Seed complete.');
    await client_1.prisma.$disconnect();
};
run().catch((err) => {
    console.error(err);
    process.exit(1);
});
