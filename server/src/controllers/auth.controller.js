import env from '../config/env.js';
import * as authService from '../services/auth.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

const REFRESH_COOKIE_NAME = 'refreshToken';

const getRefreshCookieOptions = () => ({
  httpOnly: true,
  sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
  secure: env.nodeEnv === 'production',
  path: '/api/v1/auth',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

export const register = async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.register(req.body);
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, getRefreshCookieOptions());

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Registration successful',
    data: { user, accessToken },
  });
};

export const login = async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.login(req.body);
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, getRefreshCookieOptions());

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Login successful',
    data: { user, accessToken },
  });
};

export const refresh = async (req, res) => {
  const rawToken = req.cookies?.[REFRESH_COOKIE_NAME];
  const { user, accessToken, refreshToken } = await authService.refreshSession(rawToken);
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, getRefreshCookieOptions());

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Token refreshed',
    data: { user, accessToken },
  });
};

export const logout = async (req, res) => {
  const rawToken = req.cookies?.[REFRESH_COOKIE_NAME];
  await authService.logout(rawToken);
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    secure: env.nodeEnv === 'production',
    path: '/api/v1/auth',
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Logged out successfully',
    data: null,
  });
};

export const getMe = async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Profile fetched',
    data: { user },
  });
};

export const changePassword = async (req, res) => {
  await authService.changePassword(req.user.id, req.body);
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    secure: env.nodeEnv === 'production',
    path: '/api/v1/auth',
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Password changed successfully',
    data: null,
  });
};

export const forgotPassword = async (req, res) => {
  await authService.forgotPassword(req.body);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'If an account exists, password reset instructions have been sent',
    data: null,
  });
};

export const resetPassword = async (req, res) => {
  await authService.resetPassword(req.body);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Password reset successful',
    data: null,
  });
};
