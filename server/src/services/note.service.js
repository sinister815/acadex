import { Note } from '../models/Note.model.js';
import { User } from '../models/User.model.js';
import { ApiError } from '../utils/ApiError.js';
import { uploadFile, deleteFile } from './upload.service.js';

const authorPopulate = { path: 'author', select: 'name avatar branch' };

export const createNote = async (userId, body, file) => {
  if (!file) throw ApiError.badRequest('File is required');

  const uploaded = await uploadFile(file);

  const note = await Note.create({
    ...body,
    tags: body.tags || [],
    author: userId,
    file: {
      url: uploaded.url,
      publicId: uploaded.publicId,
      format: uploaded.format,
      bytes: uploaded.bytes,
      resourceType: uploaded.resourceType,
      storage: uploaded.storage,
    },
    status: 'pending',
  });

  await User.findByIdAndUpdate(userId, { $inc: { 'stats.uploads': 1 } });
  return note.populate(authorPopulate);
};

export const getNotes = async (filters, user) => {
  const {
    page = 1,
    limit = 12,
    subject,
    semester,
    branch,
    tags,
    type,
    search,
    status,
    sort = 'newest',
  } = filters;

  const query = {};

  if (user?.role === 'admin' && status) {
    query.status = status;
  } else {
    query.status = 'approved';
  }

  if (subject) query.subject = new RegExp(subject, 'i');
  if (semester) query.semester = Number(semester);
  if (branch) query.branch = new RegExp(branch, 'i');
  if (type) query.type = type;
  if (tags) {
    const tagList = Array.isArray(tags) ? tags : tags.split(',');
    query.tags = { $in: tagList.map((t) => t.toLowerCase().trim()) };
  }
  if (search) query.$text = { $search: search };

  const sortMap = {
    newest: { createdAt: -1 },
    popular: { upvoteCount: -1 },
    downloads: { downloadCount: -1 },
  };

  const skip = (page - 1) * limit;

  const [notes, total] = await Promise.all([
    Note.find(query)
      .populate(authorPopulate)
      .sort(sortMap[sort] || sortMap.newest)
      .skip(skip)
      .limit(limit)
      .lean(),
    Note.countDocuments(query),
  ]);

  return {
    notes,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

export const getNoteById = async (id, user) => {
  const note = await Note.findById(id).populate(authorPopulate);
  if (!note) throw ApiError.notFound('Note not found');

  const canView =
    note.status === 'approved' ||
    note.author._id.toString() === user?.id?.toString() ||
    user?.role === 'admin';

  if (!canView) throw ApiError.forbidden('Note not available');

  return note;
};

export const updateNote = async (id, userId, role, updates) => {
  const note = await Note.findById(id);
  if (!note) throw ApiError.notFound('Note not found');

  const isOwner = note.author.toString() === userId;
  if (!isOwner && role !== 'admin') throw ApiError.forbidden('Not authorized');

  Object.assign(note, updates);
  if (role !== 'admin') note.status = 'pending';
  await note.save();
  return note.populate(authorPopulate);
};

export const deleteNote = async (id, userId, role) => {
  const note = await Note.findById(id);
  if (!note) throw ApiError.notFound('Note not found');

  const isOwner = note.author.toString() === userId;
  if (!isOwner && role !== 'admin') throw ApiError.forbidden('Not authorized');

  if (note.file?.publicId) {
    await deleteFile(note.file);
  }
  await note.deleteOne();
};

export const toggleUpvote = async (noteId, userId) => {
  const note = await Note.findById(noteId);
  if (!note || note.status !== 'approved') throw ApiError.notFound('Note not found');

  const idx = note.upvotes.findIndex((id) => id.toString() === userId);
  const upvoted = idx === -1;

  if (upvoted) {
    note.upvotes.push(userId);
    await User.findByIdAndUpdate(note.author, { $inc: { 'stats.upvotesReceived': 1 } });
  } else {
    note.upvotes.splice(idx, 1);
    await User.findByIdAndUpdate(note.author, { $inc: { 'stats.upvotesReceived': -1 } });
  }

  note.upvoteCount = note.upvotes.length;
  await note.save();

  return { upvoted, upvoteCount: note.upvoteCount };
};

export const incrementDownload = async (noteId) => {
  const note = await Note.findByIdAndUpdate(
    noteId,
    { $inc: { downloadCount: 1 } },
    { new: true }
  );
  if (!note || note.status !== 'approved') throw ApiError.notFound('Note not found');
  return note;
};

export const moderateNote = async (id, status) => {
  const note = await Note.findByIdAndUpdate(id, { status }, { new: true }).populate(
    authorPopulate
  );
  if (!note) throw ApiError.notFound('Note not found');
  return note;
};

export const getUserUploads = async (userId, { page = 1, limit = 12 }) => {
  const skip = (page - 1) * limit;
  const [notes, total] = await Promise.all([
    Note.find({ author: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Note.countDocuments({ author: userId }),
  ]);
  return { notes, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
};
