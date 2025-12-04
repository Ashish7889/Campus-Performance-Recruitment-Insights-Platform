"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentProfile = void 0;
const mongoose_1 = require("mongoose");
const studentProfileSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', unique: true, sparse: true },
    department: { type: String, required: true },
    batch: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true }
}, { timestamps: true });
exports.StudentProfile = (0, mongoose_1.model)('StudentProfile', studentProfileSchema);
