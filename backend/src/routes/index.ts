import { Router } from 'express';
import { authRouter } from './auth.routes';
import { overviewRouter } from './overview.routes';
import { testsRouter } from './tests.routes';
import { uploadRouter } from './upload.routes';
import { leaderboardRouter } from './leaderboard.routes';

export const router = Router();

router.use('/auth', authRouter);
router.use('/overview', overviewRouter);
router.use('/tests', testsRouter);
router.use('/upload', uploadRouter);
router.use('/leaderboard', leaderboardRouter);

// Feature routers (ambassadors, support, recruiters, rewards)
// can be mounted here as they are implemented.
