import { Router } from 'express';
import { param } from 'express-validator';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import * as bookmarkController from '../controllers/bookmark.controller.js';

const router = Router();

router.use(authenticate);
router.get('/', bookmarkController.getBookmarks);
router.post(
  '/:noteId',
  param('noteId').isMongoId(),
  validate,
  bookmarkController.toggleBookmark
);

export default router;
