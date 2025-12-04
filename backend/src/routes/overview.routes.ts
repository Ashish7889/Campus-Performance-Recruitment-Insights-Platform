import { Router } from 'express';
import { getOverview } from '../controllers/overview.controller';

export const overviewRouter = Router();
overviewRouter.get('/', getOverview);
