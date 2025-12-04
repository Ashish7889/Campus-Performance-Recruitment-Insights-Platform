"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeaderboard = void 0;
const client_1 = require("../prisma/client");
const getLeaderboard = async (req, res) => {
    const results = await client_1.prisma.testResult.findMany({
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
            badge: r.score >= 90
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
exports.getLeaderboard = getLeaderboard;
