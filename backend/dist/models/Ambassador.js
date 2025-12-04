"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ambassador = void 0;
const mongoose_1 = require("mongoose");
const ambassadorSchema = new mongoose_1.Schema({
    student: { type: mongoose_1.Schema.Types.ObjectId, ref: 'StudentProfile', required: true, unique: true },
    isNominated: { type: Boolean, default: false },
    tasksCompleted: { type: Number, default: 0 },
    directDeepDiveAccess: { type: Boolean, default: false }
}, { timestamps: true });
exports.Ambassador = (0, mongoose_1.model)('Ambassador', ambassadorSchema);
