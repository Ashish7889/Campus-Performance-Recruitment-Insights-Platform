"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reward = void 0;
const mongoose_1 = require("mongoose");
const rewardSchema = new mongoose_1.Schema({
    student: { type: mongoose_1.Schema.Types.ObjectId, ref: 'StudentProfile', required: true },
    week: { type: String, required: true },
    position: { type: Number, enum: [1, 2, 3], required: true },
    certificateUrl: String
}, { timestamps: true });
exports.Reward = (0, mongoose_1.model)('Reward', rewardSchema);
