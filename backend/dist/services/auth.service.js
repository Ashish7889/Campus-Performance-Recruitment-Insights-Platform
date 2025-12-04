"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const client_1 = require("../prisma/client");
const password_1 = require("../utils/password");
const jwt_1 = require("../utils/jwt");
const registerUser = async (data) => {
    const existing = await client_1.prisma.user.findUnique({ where: { email: data.email } });
    if (existing) {
        const error = new Error('Email already in use');
        error.statusCode = 400;
        throw error;
    }
    const passwordHash = await (0, password_1.hashPassword)(data.password);
    const user = await client_1.prisma.user.create({
        data: {
            email: data.email,
            passwordHash,
            name: data.name,
            role: data.role
        }
    });
    const token = (0, jwt_1.signToken)({ userId: user.id, role: user.role });
    return { user, token };
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const user = await client_1.prisma.user.findUnique({ where: { email } });
    if (!user) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }
    const valid = await (0, password_1.comparePassword)(password, user.passwordHash);
    if (!valid) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }
    const token = (0, jwt_1.signToken)({ userId: user.id, role: user.role });
    return { user, token };
};
exports.loginUser = loginUser;
