import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import * as noteService from '../services/note.service.js';
import { env } from '../config/env.js';

const resolveFileUrl = (url) =>
  url?.startsWith('http') ? url : `${env.serverUrl}${url}`;

export const createNote = asyncHandler(async (req, res) => {
  let tags = [];
  if (req.body.tags) {
    try {
      tags = typeof req.body.tags === 'string' ? JSON.parse(req.body.tags) : req.body.tags;
    } catch {
      tags = String(req.body.tags).split(',').map((t) => t.trim());
    }
  }

  const note = await noteService.createNote(
    req.user._id,
    { ...req.body, semester: Number(req.body.semester), tags },
    req.file
  );

  sendSuccess(res, {
    statusCode: 201,
    message: 'Note uploaded successfully — pending approval',
    data: { note },
  });
});

export const getNotes = asyncHandler(async (req, res) => {
  const user = req.user ? { role: req.user.role, id: req.user._id.toString() } : null;
  const result = await noteService.getNotes(req.query, user);

  sendSuccess(res, {
    message: 'Notes fetched successfully',
    data: result,
  });
});

export const getNote = asyncHandler(async (req, res) => {
  const user = req.user ? { role: req.user.role, id: req.user._id.toString() } : null;
  const note = await noteService.getNoteById(req.params.id, user);

  if (note?.file?.url) {
    note.file.url = resolveFileUrl(note.file.url);
  }

  sendSuccess(res, {
    message: 'Note fetched successfully',
    data: { note },
  });
});

export const updateNote = asyncHandler(async (req, res) => {
  const note = await noteService.updateNote(
    req.params.id,
    req.user._id.toString(),
    req.user.role,
    req.body
  );

  sendSuccess(res, { message: 'Note updated', data: { note } });
});

export const deleteNote = asyncHandler(async (req, res) => {
  await noteService.deleteNote(req.params.id, req.user._id.toString(), req.user.role);
  sendSuccess(res, { message: 'Note deleted' });
});

export const upvoteNote = asyncHandler(async (req, res) => {
  const result = await noteService.toggleUpvote(req.params.id, req.user._id.toString());
  sendSuccess(res, { message: 'Upvote updated', data: result });
});

export const downloadNote = asyncHandler(async (req, res) => {
  const note = await noteService.incrementDownload(req.params.id);
  sendSuccess(res, {
    message: 'Download recorded',
    data: {
      url: resolveFileUrl(note.file?.url),
      downloadCount: note.downloadCount,
    },
  });
});
