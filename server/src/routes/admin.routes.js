import { Router } from 'express';
import { body, param } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import * as adminController from '../controllers/admin.controller.js';
import * as noteController from '../controllers/note.controller.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/dashboard', adminController.getDashboard);
router.patch(
  '/notes/:id/moderate',
  param('id').isMongoId(),
  body('status').isIn(['approved', 'rejected', 'pending']),
  validate,
  adminController.moderateNote
);
router.delete('/notes/:id', param('id').isMongoId(), validate, noteController.deleteNote);
router.patch(
  '/users/:id/ban',
  param('id').isMongoId(),
  body('isBanned').optional().isBoolean(),
  validate,
  adminController.banUser
);
router.get('/reports', adminController.getReports);

export default router;
