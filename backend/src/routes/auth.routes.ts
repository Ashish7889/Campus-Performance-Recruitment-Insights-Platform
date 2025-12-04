import { Router } from 'express';
import { body } from 'express-validator';
import { login, register } from '../controllers/auth.controller';
import { validateRequest } from '../middleware/validateRequest';

export const authRouter = Router();

authRouter.post(
  '/register',
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('name').notEmpty(),
    body('role').isIn(['admin', 'student', 'ambassador', 'recruiter'])
  ],
  validateRequest,
  register
);

authRouter.post(
  '/login',
  [body('email').isEmail(), body('password').notEmpty()],
  validateRequest,
  login
);
