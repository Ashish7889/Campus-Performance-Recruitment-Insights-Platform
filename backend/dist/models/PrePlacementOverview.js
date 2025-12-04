"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrePlacementOverview = void 0;
const mongoose_1 = require("mongoose");
const prePlacementOverviewSchema = new mongoose_1.Schema({
    content: { type: String, required: true }
}, { timestamps: true });
exports.PrePlacementOverview = (0, mongoose_1.model)('PrePlacementOverview', prePlacementOverviewSchema);
