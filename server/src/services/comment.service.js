import { Comment } from '../models/Comment.model.js';
import { Note } from '../models/Note.model.js';
import { ApiError } from '../utils/ApiError.js';

export const createComment = async (noteId, userId, { content, parentComment }) => {
  const note = await Note.findById(noteId);
  if (!note || note.status !== 'approved') throw ApiError.notFound('Note not found');

  const comment = await Comment.create({
    content,
    author: userId,
    note: noteId,
    parentComment: parentComment || null,
  });

  return comment.populate('author', 'name avatar');
};

export const getCommentsByNote = async (noteId, { page = 1, limit = 20 }) => {
  const skip = (page - 1) * limit;
  const [comments, total] = await Promise.all([
    Comment.find({ note: noteId, parentComment: null })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Comment.countDocuments({ note: noteId, parentComment: null }),
  ]);

  return { comments, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
};

export const deleteComment = async (id, userId, role) => {
  const comment = await Comment.findById(id);
  if (!comment) throw ApiError.notFound('Comment not found');

  if (comment.author.toString() !== userId && role !== 'admin') {
    throw ApiError.forbidden('Not authorized');
  }

  await comment.deleteOne();
};
