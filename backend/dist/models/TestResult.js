"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestResult = void 0;
const mongoose_1 = require("mongoose");
const testResultSchema = new mongoose_1.Schema({
    student: { type: mongoose_1.Schema.Types.ObjectId, ref: 'StudentProfile', required: true },
    testType: { type: String, enum: ['smart', 'deepDive'], required: true },
    score: { type: Number, required: true },
    maxScore: { type: Number, required: true },
    percentile: Number,
    passed: { type: Boolean, required: true },
    department: { type: String, required: true },
    batch: { type: String, required: true },
    recommendationTags: [String]
}, { timestamps: true });
exports.TestResult = (0, mongoose_1.model)('TestResult', testResultSchema);
