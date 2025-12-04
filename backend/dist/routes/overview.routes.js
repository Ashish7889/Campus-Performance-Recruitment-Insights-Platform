"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.overviewRouter = void 0;
const express_1 = require("express");
const overview_controller_1 = require("../controllers/overview.controller");
exports.overviewRouter = (0, express_1.Router)();
exports.overviewRouter.get('/', overview_controller_1.getOverview);
