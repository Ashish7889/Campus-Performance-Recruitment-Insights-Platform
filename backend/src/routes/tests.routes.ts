import { Router } from 'express';
import { getSmartStats, getDeepDiveStats } from '../controllers/tests.controller';

export const testsRouter = Router();
testsRouter.get('/smart/stats', getSmartStats);
testsRouter.get('/deepdive/stats', getDeepDiveStats);
