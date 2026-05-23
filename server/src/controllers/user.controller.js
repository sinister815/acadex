import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { User } from '../models/User.model.js';
import { ApiError } from '../utils/ApiError.js';
import * as authService from '../services/auth.service.js';
import * as noteService from '../services/note.service.js';

export const updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['name', 'branch', 'semester', 'bio'];
  const updates = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  });

  if (!user) throw ApiError.notFound('User not found');

  sendSuccess(res, {
    message: 'Profile updated',
    data: { user: authService.sanitizeUser(user) },
  });
});

export const getUploadHistory = asyncHandler(async (req, res) => {
  const result = await noteService.getUserUploads(req.user._id, req.query);
  sendSuccess(res, {
    message: 'Upload history fetched',
    data: result,
  });
});
