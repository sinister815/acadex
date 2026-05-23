import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import * as bookmarkService from '../services/bookmark.service.js';

export const toggleBookmark = asyncHandler(async (req, res) => {
  const result = await bookmarkService.toggleBookmark(req.user._id, req.params.noteId);
  sendSuccess(res, { message: 'Bookmark updated', data: result });
});

export const getBookmarks = asyncHandler(async (req, res) => {
  const result = await bookmarkService.getUserBookmarks(req.user._id, req.query);
  sendSuccess(res, { message: 'Bookmarks fetched', data: result });
});
