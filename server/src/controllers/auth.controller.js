import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/ApiResponse.js';
import { cookieOptions } from '../utils/generateToken.js';
import * as authService from '../services/auth.service.js';

const setRefreshCookie = (res, refreshToken) => {
  res.cookie('refreshToken', refreshToken, cookieOptions);
};

export const register = asyncHandler(async (req, res) => {
  const { user, tokens } = await authService.registerUser(req.body);
  setRefreshCookie(res, tokens.refreshToken);

  sendSuccess(res, {
    statusCode: 201,
    message: 'Registration successful',
    data: {
      user: authService.sanitizeUser(user),
      accessToken: tokens.accessToken,
    },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { user, tokens } = await authService.loginUser(req.body);
  setRefreshCookie(res, tokens.refreshToken);

  sendSuccess(res, {
    message: 'Login successful',
    data: {
      user: authService.sanitizeUser(user),
      accessToken: tokens.accessToken,
    },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies?.refreshToken;
  const { user, tokens } = await authService.refreshAccessToken(refreshToken);
  setRefreshCookie(res, tokens.refreshToken);

  sendSuccess(res, {
    message: 'Token refreshed',
    data: {
      user: authService.sanitizeUser(user),
      accessToken: tokens.accessToken,
    },
  });
});

export const logout = asyncHandler(async (req, res) => {
  await authService.logoutUser(req.user._id);
  res.clearCookie('refreshToken', cookieOptions);
  sendSuccess(res, { message: 'Logged out successfully' });
});

export const getMe = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: 'Profile fetched',
    data: { user: authService.sanitizeUser(req.user) },
  });
});
