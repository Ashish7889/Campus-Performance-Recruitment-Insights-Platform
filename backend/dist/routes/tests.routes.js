"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.testsRouter = void 0;
const express_1 = require("express");
const tests_controller_1 = require("../controllers/tests.controller");
exports.testsRouter = (0, express_1.Router)();
exports.testsRouter.get('/smart/stats', tests_controller_1.getSmartStats);
exports.testsRouter.get('/deepdive/stats', tests_controller_1.getDeepDiveStats);
