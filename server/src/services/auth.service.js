import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.model.js';
import College from '../models/College.model.js';
import { ROLES } from '../constants/roles.js';
import { AppError } from '../utils/AppError.js';
import { generateRandomToken, hashToken } from '../utils/crypto.js';

const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const RESET_TTL_MS = 15 * 60 * 1000;
const MAX_REFRESH_TOKENS = 5;

const signAccessToken = (user) => {
  return jwt.sign(
    {
      sub: user._id.toString(),
      role: user.role,
      collegeId: user.collegeId ? user.collegeId.toString() : null,
    },
    env.jwtAccessSecret,
    { expiresIn: env.jwtAccessExpiresIn }
  );
};

const signRefreshToken = (user) => {
  return jwt.sign(
    {
      sub: user._id.toString(),
      jti: generateRandomToken(16),
    },
    env.jwtRefreshSecret,
    { expiresIn: env.jwtRefreshExpiresIn }
  );
};

const issueSessionTokens = async (user) => {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  const now = new Date();

  const validTokens = (user.refreshTokens || []).filter((t) => t.expiresAt > now);
  validTokens.push({
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
    createdAt: now,
  });

  user.refreshTokens = validTokens.slice(-MAX_REFRESH_TOKENS);
  await user.save();

  return { accessToken, refreshToken };
};

export const register = async (payload) => {
  const collegeQuery = payload.collegeId
    ? { _id: payload.collegeId, isActive: true }
    : { code: payload.collegeCode.toUpperCase(), isActive: true };

  let college = await College.findOne(collegeQuery);
  if (!college && payload.collegeCode) {
    const normalizedCode = payload.collegeCode.trim().toUpperCase();
    college = await College.create({
      name: payload.collegeName?.trim() || normalizedCode,
      code: normalizedCode,
      isActive: true,
    });
  }
  if (!college) {
    throw new AppError(404, 'College not found or inactive');
  }

  const existing = await User.findOne({ email: payload.email });
  if (existing) {
    throw new AppError(409, 'Email is already registered');
  }

  const passwordHash = await bcrypt.hash(payload.password, env.bcryptRounds);

  const user = await User.create({
    collegeId: college._id,
    name: payload.name,
    email: payload.email,
    passwordHash,
    role: ROLES.STUDENT,
    department: payload.department,
    graduationYear: payload.graduationYear,
  });

  const { accessToken, refreshToken } = await issueSessionTokens(user);
  return { user: user.toJSON(), accessToken, refreshToken };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+passwordHash +refreshTokens');
  if (!user) {
    throw new AppError(401, 'Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError(401, 'Invalid email or password');
  }

  if (!user.isActive || user.isSuspended) {
    throw new AppError(403, 'Account is inactive or suspended');
  }

  const { accessToken, refreshToken } = await issueSessionTokens(user);
  return { user: user.toJSON(), accessToken, refreshToken };
};

export const refreshSession = async (rawRefreshToken) => {
  if (!rawRefreshToken) {
    throw new AppError(401, 'Refresh token required');
  }

  let payload;
  try {
    payload = jwt.verify(rawRefreshToken, env.jwtRefreshSecret);
  } catch {
    throw new AppError(401, 'Invalid or expired refresh token');
  }

  const user = await User.findById(payload.sub).select('+refreshTokens');
  if (!user || !user.isActive || user.isSuspended) {
    throw new AppError(401, 'Account is inactive or suspended');
  }

  const incomingHash = hashToken(rawRefreshToken);
  const tokenIndex = user.refreshTokens.findIndex(
    (t) => t.tokenHash === incomingHash && t.expiresAt > new Date()
  );

  if (tokenIndex === -1) {
    // Possible token reuse: revoke all active sessions for safety
    user.refreshTokens = [];
    await user.save();
    throw new AppError(401, 'Refresh token revoked or reused');
  }

  // Rotate: remove used refresh token and issue a fresh pair
  user.refreshTokens.splice(tokenIndex, 1);
  const { accessToken, refreshToken } = await issueSessionTokens(user);

  return { user: user.toJSON(), accessToken, refreshToken };
};

export const logout = async (rawRefreshToken) => {
  if (!rawRefreshToken) return;

  try {
    const payload = jwt.verify(rawRefreshToken, env.jwtRefreshSecret);
    const tokenHash = hashToken(rawRefreshToken);
    await User.updateOne(
      { _id: payload.sub },
      { $pull: { refreshTokens: { tokenHash } } }
    );
  } catch {
    // Ignore invalid/expired token on logout
  }
};

export const getCurrentUser = async (userId) => {
  const user = await User.findById(userId).populate('collegeId', 'name code');
  if (!user) {
    throw new AppError(404, 'User not found');
  }
  return user;
};

export const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await User.findById(userId).select('+passwordHash +refreshTokens');
  if (!user) {
    throw new AppError(404, 'User not found');
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new AppError(400, 'Current password is incorrect');
  }

  user.passwordHash = await bcrypt.hash(newPassword, env.bcryptRounds);
  user.refreshTokens = [];
  await user.save();
};

export const forgotPassword = async ({ email }) => {
  const user = await User.findOne({ email });
  if (!user) {
    return null;
  }

  const resetToken = generateRandomToken(32);
  user.passwordResetTokenHash = hashToken(resetToken);
  user.passwordResetExpiresAt = new Date(Date.now() + RESET_TTL_MS);
  await user.save();

  return resetToken;
};

export const resetPassword = async ({ token, newPassword }) => {
  const tokenHash = hashToken(token);
  const user = await User.findOne({
    passwordResetTokenHash: tokenHash,
    passwordResetExpiresAt: { $gt: new Date() },
  }).select('+passwordHash +refreshTokens');

  if (!user) {
    throw new AppError(400, 'Invalid or expired reset token');
  }

  user.passwordHash = await bcrypt.hash(newPassword, env.bcryptRounds);
  user.passwordResetTokenHash = undefined;
  user.passwordResetExpiresAt = undefined;
  user.refreshTokens = [];
  await user.save();
};
