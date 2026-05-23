import { Router } from 'express';
import { authenticate, optionalAuth, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { upload } from '../middleware/upload.middleware.js';
import {
  createNoteValidator,
  updateNoteValidator,
  noteIdValidator,
  listNotesValidator,
} from '../validators/note.validator.js';
import * as noteController from '../controllers/note.controller.js';

const router = Router();

router.get('/', listNotesValidator, validate, optionalAuth, noteController.getNotes);
router.get('/:id', noteIdValidator, validate, optionalAuth, noteController.getNote);
router.post(
  '/',
  authenticate,
  upload.single('file'),
  createNoteValidator,
  validate,
  noteController.createNote
);
router.patch(
  '/:id',
  authenticate,
  updateNoteValidator,
  validate,
  noteController.updateNote
);
router.delete('/:id', authenticate, noteIdValidator, validate, noteController.deleteNote);
router.post('/:id/upvote', authenticate, noteIdValidator, validate, noteController.upvoteNote);
router.post('/:id/download', noteIdValidator, validate, noteController.downloadNote);

export default router;
