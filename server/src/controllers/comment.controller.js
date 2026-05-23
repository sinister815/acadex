import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import * as commentService from '../services/comment.service.js';

export const createComment = asyncHandler(async (req, res) => {
  const comment = await commentService.createComment(req.params.noteId, req.user._id, req.body);
  sendSuccess(res, {
    statusCode: 201,
    message: 'Comment added',
    data: { comment },
  });
});

export const getComments = asyncHandler(async (req, res) => {
  const result = await commentService.getCommentsByNote(req.params.noteId, req.query);
  sendSuccess(res, { message: 'Comments fetched', data: result });
});

export const deleteComment = asyncHandler(async (req, res) => {
  await commentService.deleteComment(req.params.id, req.user._id.toString(), req.user.role);
  sendSuccess(res, { message: 'Comment deleted' });
});
