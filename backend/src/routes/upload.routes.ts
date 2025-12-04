import { Router } from 'express';
import { uploadSmartTest, uploadDeepDive } from '../controllers/upload.controller';
import { authMiddleware } from '../middleware/authMiddleware';
import multer from 'multer';

const upload = multer({ dest: 'uploads/' });

export const uploadRouter = Router();

uploadRouter.post('/smart', authMiddleware, upload.single('file'), uploadSmartTest);
uploadRouter.post('/deepdive', authMiddleware, upload.single('file'), uploadDeepDive);
