import { body, param, query } from 'express-validator';

export const createNoteValidator = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
  body('description').optional().trim().isLength({ max: 2000 }),
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('semester').isInt({ min: 1, max: 8 }).withMessage('Semester must be 1-8'),
  body('branch').trim().notEmpty().withMessage('Branch is required'),
  body('tags').optional().isArray(),
  body('type').optional().isIn(['notes', 'pyq', 'cheatsheet', 'other']),
];

export const updateNoteValidator = [
  param('id').isMongoId().withMessage('Invalid note ID'),
  body('title').optional().trim().isLength({ max: 200 }),
  body('description').optional().trim().isLength({ max: 2000 }),
  body('subject').optional().trim(),
  body('semester').optional().isInt({ min: 1, max: 8 }),
  body('branch').optional().trim(),
  body('tags').optional().isArray(),
];

export const noteIdValidator = [param('id').isMongoId().withMessage('Invalid note ID')];

export const listNotesValidator = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('semester').optional().isInt({ min: 1, max: 8 }),
  query('search').optional().trim(),
];
