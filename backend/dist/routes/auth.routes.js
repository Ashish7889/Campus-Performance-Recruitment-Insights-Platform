"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const auth_controller_1 = require("../controllers/auth.controller");
const validateRequest_1 = require("../middleware/validateRequest");
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/register', [
    (0, express_validator_1.body)('email').isEmail(),
    (0, express_validator_1.body)('password').isLength({ min: 6 }),
    (0, express_validator_1.body)('name').notEmpty(),
    (0, express_validator_1.body)('role').isIn(['admin', 'student', 'ambassador', 'recruiter'])
], validateRequest_1.validateRequest, auth_controller_1.register);
exports.authRouter.post('/login', [(0, express_validator_1.body)('email').isEmail(), (0, express_validator_1.body)('password').notEmpty()], validateRequest_1.validateRequest, auth_controller_1.login);
