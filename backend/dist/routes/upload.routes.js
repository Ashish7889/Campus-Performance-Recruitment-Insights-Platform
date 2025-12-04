"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadRouter = void 0;
const express_1 = require("express");
const upload_controller_1 = require("../controllers/upload.controller");
const authMiddleware_1 = require("../middleware/authMiddleware");
const multer_1 = __importDefault(require("multer"));
const upload = (0, multer_1.default)({ dest: 'uploads/' });
exports.uploadRouter = (0, express_1.Router)();
exports.uploadRouter.post('/smart', authMiddleware_1.authMiddleware, upload.single('file'), upload_controller_1.uploadSmartTest);
exports.uploadRouter.post('/deepdive', authMiddleware_1.authMiddleware, upload.single('file'), upload_controller_1.uploadDeepDive);
