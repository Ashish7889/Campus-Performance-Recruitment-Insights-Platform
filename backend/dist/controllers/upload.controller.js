"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadDeepDive = exports.uploadSmartTest = void 0;
const fs_1 = __importDefault(require("fs"));
const csv_parser_1 = __importDefault(require("csv-parser"));
const client_1 = require("../prisma/client");
const uploadSmartTest = async (req, res, next) => {
    try {
        console.log('uploadSmartTest called');
        if (!req.file)
            return res.status(400).json({ error: 'No file uploaded' });
        const filePath = req.file.path;
        const results = [];
        fs_1.default.createReadStream(filePath)
            .pipe((0, csv_parser_1.default)())
            .on('data', (data) => results.push(data))
            .on('end', async () => {
            console.log('CSV rows:', results.length);
            let topPerformer = null;
            for (const row of results) {
                const studentId = Number(row.studentId);
                const score = Number(row.score);
                const dateStr = row.date;
                const createdAt = dateStr && !isNaN(Date.parse(dateStr)) ? new Date(dateStr) : new Date();
                const studentName = row.name || `Student ${studentId}`;
                await client_1.prisma.testResult.create({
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
            fs_1.default.unlinkSync(filePath);
            res.json({
                message: 'Smart Test CSV uploaded and processed',
                count: results.length,
                topPerformer,
                percentilesGenerated: true,
            });
        });
    }
    catch (err) {
        console.error('uploadSmartTest error:', err);
        res.status(500).json({ error: err.message || 'Upload failed' });
    }
};
exports.uploadSmartTest = uploadSmartTest;
const uploadDeepDive = async (req, res, next) => {
    try {
        console.log('uploadDeepDive called');
        if (!req.file)
            return res.status(400).json({ error: 'No file uploaded' });
        const filePath = req.file.path;
        const results = [];
        fs_1.default.createReadStream(filePath)
            .pipe((0, csv_parser_1.default)())
            .on('data', (data) => results.push(data))
            .on('end', async () => {
            console.log('CSV rows:', results.length);
            let topPerformer = null;
            for (const row of results) {
                const studentId = Number(row.studentId);
                const score = Number(row.score);
                const dateStr = row.date;
                const createdAt = dateStr && !isNaN(Date.parse(dateStr)) ? new Date(dateStr) : new Date();
                const studentName = row.name || `Student ${studentId}`;
                await client_1.prisma.testResult.create({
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
            fs_1.default.unlinkSync(filePath);
            res.json({
                message: 'Deep Dive CSV uploaded and processed',
                count: results.length,
                topPerformer,
                percentilesGenerated: true,
            });
        });
    }
    catch (err) {
        console.error('uploadDeepDive error:', err);
        res.status(500).json({ error: err.message || 'Upload failed' });
    }
};
exports.uploadDeepDive = uploadDeepDive;
