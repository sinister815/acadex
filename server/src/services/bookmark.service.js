import { Bookmark } from '../models/Bookmark.model.js';
import { Note } from '../models/Note.model.js';
import { ApiError } from '../utils/ApiError.js';

export const toggleBookmark = async (userId, noteId) => {
  const note = await Note.findById(noteId);
  if (!note || note.status !== 'approved') throw ApiError.notFound('Note not found');

  const existing = await Bookmark.findOne({ user: userId, note: noteId });

  if (existing) {
    await existing.deleteOne();
    return { bookmarked: false };
  }

  await Bookmark.create({ user: userId, note: noteId });
  return { bookmarked: true };
};

export const getUserBookmarks = async (userId, { page = 1, limit = 12 }) => {
  const skip = (page - 1) * limit;

  const [bookmarks, total] = await Promise.all([
    Bookmark.find({ user: userId })
      .populate({
        path: 'note',
        populate: { path: 'author', select: 'name avatar' },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Bookmark.countDocuments({ user: userId }),
  ]);

  return {
    bookmarks: bookmarks.map((b) => b.note).filter(Boolean),
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  };
};
