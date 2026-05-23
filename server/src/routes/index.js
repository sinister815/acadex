import { Router } from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import noteRoutes from './note.routes.js';
import bookmarkRoutes from './bookmark.routes.js';
import commentRoutes from './comment.routes.js';
import adminRoutes from './admin.routes.js';
import * as adminController from '../controllers/admin.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { body } from 'express-validator';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ success: true, message: 'API is healthy', data: { timestamp: new Date() } });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/notes', noteRoutes);
router.use('/bookmarks', bookmarkRoutes);
router.use('/comments', commentRoutes);
router.use('/admin', adminRoutes);

router.post(
  '/reports',
  authenticate,
  body('reason').isIn(['spam', 'inappropriate', 'copyright', 'misleading', 'other']),
  validate,
  adminController.createReport
);

export default router;
