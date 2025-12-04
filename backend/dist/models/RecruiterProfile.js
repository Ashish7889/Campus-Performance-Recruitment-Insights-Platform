"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecruiterProfile = void 0;
const mongoose_1 = require("mongoose");
const recruiterProfileSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    company: { type: String, required: true },
    departmentInterest: { type: [String], default: [] }
}, { timestamps: true });
exports.RecruiterProfile = (0, mongoose_1.model)('RecruiterProfile', recruiterProfileSchema);
