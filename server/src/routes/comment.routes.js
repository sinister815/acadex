import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { param } from 'express-validator';
import {
  createCommentValidator,
  commentIdValidator,
} from '../validators/comment.validator.js';
import * as commentController from '../controllers/comment.controller.js';

const router = Router();

router.get(
  '/note/:noteId',
  param('noteId').isMongoId(),
  validate,
  commentController.getComments
);
router.post(
  '/note/:noteId',
  authenticate,
  createCommentValidator,
  validate,
  commentController.createComment
);
router.delete('/:id', authenticate, commentIdValidator, validate, commentController.deleteComment);

export default router;
