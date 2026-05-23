import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { updateProfileValidator } from '../validators/auth.validator.js';
import * as userController from '../controllers/user.controller.js';

const router = Router();

router.use(authenticate);
router.patch('/profile', updateProfileValidator, validate, userController.updateProfile);
router.get('/uploads', userController.getUploadHistory);

export default router;
