import bcrypt from 'bcrypt';
import env from '../config/env.js';
import College from '../models/College.model.js';
import User from '../models/User.model.js';
import Project from '../models/Project.model.js';
import Post from '../models/Post.model.js';
import Event from '../models/Event.model.js';
import Report from '../models/Report.model.js';
import { ROLES } from '../constants/roles.js';
import { REPORT_STATUS } from '../constants/statuses.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const createCollege = async (payload) => {
  const existing = await College.findOne({ code: payload.code.toUpperCase() });
  if (existing) {
    throw new AppError(409, 'College code already exists');
  }
  return College.create(payload);
};

export const listColleges = async (query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);
  const [items, total] = await Promise.all([
    College.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
    College.countDocuments(),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};

export const createCollegeAdmin = async ({ name, email, password, collegeId }) => {
  const college = await College.findById(collegeId);
  if (!college || !college.isActive) {
    throw new AppError(404, 'College not found or inactive');
  }

  const existing = await User.findOne({ email });
  if (existing) {
    throw new AppError(409, 'Email is already registered');
  }

  const passwordHash = await bcrypt.hash(password, env.bcryptRounds);
  const admin = await User.create({
    collegeId: college._id,
    name,
    email,
    passwordHash,
    role: ROLES.COLLEGE_ADMIN,
  });

  return admin.toJSON();
};

export const setUserSuspension = async (currentUser, targetUserId, isSuspended) => {
  if (currentUser.id === targetUserId) {
    throw new AppError(400, 'Cannot suspend your own account');
  }

  const targetUser = await User.findById(targetUserId);
  if (!targetUser) {
    throw new AppError(404, 'User not found');
  }

  if (targetUser.role === ROLES.SUPER_ADMIN) {
    throw new AppError(403, 'Cannot suspend a super admin');
  }

  assertSameCollege(currentUser, targetUser.collegeId);

  targetUser.isSuspended = isSuspended;
  if (isSuspended) {
    targetUser.refreshTokens = [];
  }
  await targetUser.save();

  return targetUser;
};

export const getPlatformAnalytics = async () => {
  const [colleges, users, projects, posts, events, pendingReports] = await Promise.all([
    College.countDocuments({ isActive: true }),
    User.countDocuments({ isActive: true }),
    Project.countDocuments(),
    Post.countDocuments(),
    Event.countDocuments(),
    Report.countDocuments({ status: REPORT_STATUS.PENDING }),
  ]);

  return { colleges, users, projects, posts, events, pendingReports };
};

export const getCollegeAnalytics = async (currentUser, query = {}) => {
  const collegeId =
    currentUser.role === ROLES.SUPER_ADMIN && query.collegeId
      ? query.collegeId
      : currentUser.collegeId;

  if (!collegeId) {
    throw new AppError(400, 'collegeId is required');
  }

  const [students, projects, posts, events, pendingReports] = await Promise.all([
    User.countDocuments({ collegeId, role: ROLES.STUDENT, isActive: true }),
    Project.countDocuments({ collegeId }),
    Post.countDocuments({ collegeId }),
    Event.countDocuments({ collegeId }),
    Report.countDocuments({ collegeId, status: REPORT_STATUS.PENDING }),
  ]);

  return { collegeId, students, projects, posts, events, pendingReports };
};
