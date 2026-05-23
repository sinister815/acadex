import { body, param } from 'express-validator';

export const createCommentValidator = [
  param('noteId').isMongoId().withMessage('Invalid note ID'),
  body('content').trim().notEmpty().withMessage('Comment is required').isLength({ max: 1000 }),
  body('parentComment').optional().isMongoId(),
];

export const commentIdValidator = [param('id').isMongoId().withMessage('Invalid comment ID')];
