"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOverview = void 0;
const client_1 = require("../prisma/client");
const getOverview = async (_req, res, next) => {
    try {
        const overview = await client_1.prisma.prePlacementOverview.findFirst();
        res.json({ content: overview?.content || 'No overview available.' });
    }
    catch (err) {
        next(err);
    }
};
exports.getOverview = getOverview;
