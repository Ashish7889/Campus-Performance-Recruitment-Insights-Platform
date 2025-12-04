"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDeepDiveStats = exports.getSmartStats = void 0;
const client_1 = require("../prisma/client");
const getSmartStats = async (req, res, next) => {
    try {
        const passCutoff = parseInt(req.query.passCutoff ?? '60', 10);
        const all = await client_1.prisma.testResult.findMany({ where: { testType: 'smart' } });
        const total = all.length;
        const avgScore = total ? all.reduce((sum, r) => sum + r.score, 0) / total : 0;
        const passed = all.filter(r => r.score >= passCutoff).length;
        const failed = total - passed;
        res.json({ total, avgScore, passed, failed, passCutoff });
    }
    catch (err) {
        next(err);
    }
};
exports.getSmartStats = getSmartStats;
const getDeepDiveStats = async (req, res, next) => {
    try {
        const passCutoff = parseInt(req.query.passCutoff ?? '60', 10);
        const all = await client_1.prisma.testResult.findMany({ where: { testType: 'deepdive' } });
        const total = all.length;
        const avgScore = total ? all.reduce((sum, r) => sum + r.score, 0) / total : 0;
        const passed = all.filter(r => r.score >= passCutoff).length;
        const failed = total - passed;
        res.json({ total, avgScore, passed, failed, passCutoff });
    }
    catch (err) {
        next(err);
    }
};
exports.getDeepDiveStats = getDeepDiveStats;
