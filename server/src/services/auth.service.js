import crypto from 'crypto';
import { User } from '../models/User.model.js';
import { ApiError } from '../utils/ApiError.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../utils/generateToken.js';

const hashToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex');

const buildTokens = (user) => {
  const payload = { id: user._id, role: user.role, tokenVersion: user.tokenVersion };
  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken(payload),
  };
};

export const registerUser = async ({ name, email, password, branch, semester }) => {
  const exists = await User.findOne({ email });
  if (exists) throw ApiError.conflict('Email already registered');

  const user = await User.create({ name, email, password, branch, semester });
  const tokens = buildTokens(user);

  user.refreshTokenHash = hashToken(tokens.refreshToken);
  await user.save({ validateBeforeSave: false });

  return { user, tokens };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password +refreshTokenHash');
  if (!user) throw ApiError.unauthorized('Invalid email or password');
  if (user.isBanned) throw ApiError.forbidden('Account suspended');

  const valid = await user.comparePassword(password);
  if (!valid) throw ApiError.unauthorized('Invalid email or password');

  const tokens = buildTokens(user);
  user.refreshTokenHash = hashToken(tokens.refreshToken);
  await user.save({ validateBeforeSave: false });

  return { user, tokens };
};

export const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) throw ApiError.unauthorized('Refresh token required');

  const decoded = verifyRefreshToken(refreshToken);
  const user = await User.findById(decoded.id).select('+refreshTokenHash');

  if (!user || user.isBanned) throw ApiError.unauthorized('Invalid session');
  if (decoded.tokenVersion !== user.tokenVersion) {
    throw ApiError.unauthorized('Session expired — please login again');
  }

  const tokenHash = hashToken(refreshToken);
  if (user.refreshTokenHash !== tokenHash) {
    throw ApiError.unauthorized('Invalid refresh token');
  }

  const tokens = buildTokens(user);
  user.refreshTokenHash = hashToken(tokens.refreshToken);
  await user.save({ validateBeforeSave: false });

  return { user, tokens };
};

export const logoutUser = async (userId) => {
  await User.findByIdAndUpdate(userId, {
    $unset: { refreshTokenHash: 1 },
    $inc: { tokenVersion: 1 },
  });
};

export const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  branch: user.branch,
  semester: user.semester,
  avatar: user.avatar,
  bio: user.bio,
  stats: user.stats,
  createdAt: user.createdAt,
});
