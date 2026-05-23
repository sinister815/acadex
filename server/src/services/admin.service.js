import { Note } from '../models/Note.model.js';
import { User } from '../models/User.model.js';
import { Report } from '../models/Report.model.js';
import { ApiError } from '../utils/ApiError.js';

export const getDashboardStats = async () => {
  const [
    totalUsers,
    totalNotes,
    pendingNotes,
    approvedNotes,
    openReports,
    recentNotes,
    topContributors,
  ] = await Promise.all([
    User.countDocuments(),
    Note.countDocuments(),
    Note.countDocuments({ status: 'pending' }),
    Note.countDocuments({ status: 'approved' }),
    Report.countDocuments({ status: 'open' }),
    Note.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('author', 'name')
      .select('title status createdAt')
      .lean(),
    User.find()
      .sort({ 'stats.uploads': -1 })
      .limit(5)
      .select('name stats.uploads stats.upvotesReceived')
      .lean(),
  ]);

  const uploadsByMonth = await Note.aggregate([
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
    { $limit: 6 },
  ]);

  return {
    totals: { users: totalUsers, notes: totalNotes, pendingNotes, approvedNotes, openReports },
    recentNotes,
    topContributors,
    uploadsByMonth,
  };
};

export const banUser = async (userId, isBanned = true) => {
  const user = await User.findByIdAndUpdate(userId, { isBanned }, { new: true }).select(
    '-password'
  );
  if (!user) throw ApiError.notFound('User not found');
  return user;
};

export const createReport = async (reporterId, data) => {
  return Report.create({ reporter: reporterId, ...data });
};

export const getReports = async ({ page = 1, limit = 20, status = 'open' }) => {
  const skip = (page - 1) * limit;
  const query = status ? { status } : {};

  const [reports, total] = await Promise.all([
    Report.find(query)
      .populate('reporter', 'name email')
      .populate('reportedUser', 'name email')
      .populate('note', 'title')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Report.countDocuments(query),
  ]);

  return { reports, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
};
