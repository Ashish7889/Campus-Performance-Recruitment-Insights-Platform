"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const auth_routes_1 = require("./auth.routes");
const overview_routes_1 = require("./overview.routes");
const tests_routes_1 = require("./tests.routes");
const upload_routes_1 = require("./upload.routes");
const leaderboard_routes_1 = require("./leaderboard.routes");
exports.router = (0, express_1.Router)();
exports.router.use('/auth', auth_routes_1.authRouter);
exports.router.use('/overview', overview_routes_1.overviewRouter);
exports.router.use('/tests', tests_routes_1.testsRouter);
exports.router.use('/upload', upload_routes_1.uploadRouter);
exports.router.use('/leaderboard', leaderboard_routes_1.leaderboardRouter);
// Feature routers (ambassadors, support, recruiters, rewards)
// can be mounted here as they are implemented.
