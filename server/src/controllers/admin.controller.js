import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import * as adminService from '../services/admin.service.js';
import * as noteService from '../services/note.service.js';

export const getDashboard = asyncHandler(async (req, res) => {
  const stats = await adminService.getDashboardStats();
  sendSuccess(res, { message: 'Dashboard stats fetched', data: stats });
});

export const moderateNote = asyncHandler(async (req, res) => {
  const note = await noteService.moderateNote(req.params.id, req.body.status);
  sendSuccess(res, { message: `Note ${req.body.status}`, data: { note } });
});

export const banUser = asyncHandler(async (req, res) => {
  const user = await adminService.banUser(req.params.id, req.body.isBanned ?? true);
  sendSuccess(res, { message: 'User status updated', data: { user } });
});

export const createReport = asyncHandler(async (req, res) => {
  const report = await adminService.createReport(req.user._id, req.body);
  sendSuccess(res, {
    statusCode: 201,
    message: 'Report submitted',
    data: { report },
  });
});

export const getReports = asyncHandler(async (req, res) => {
  const result = await adminService.getReports(req.query);
  sendSuccess(res, { message: 'Reports fetched', data: result });
});
