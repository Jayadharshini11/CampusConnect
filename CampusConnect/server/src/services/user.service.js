import User from '../models/User.model.js';
import { ROLES } from '../constants/roles.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const listUsers = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);

  const filter = {
    isActive: true,
    isSuspended: false,
  };

  if (currentUser.role === ROLES.SUPER_ADMIN) {
    if (query.collegeId) {
      filter.collegeId = query.collegeId;
    }
  } else {
    filter.collegeId = currentUser.collegeId;
  }

  if (query.department) {
    filter.department = new RegExp(query.department, 'i');
  }
  if (query.skill) {
    filter.skills = { $in: [new RegExp(query.skill, 'i')] };
  }
  if (query.graduationYear) {
    filter.graduationYear = Number(query.graduationYear);
  }
  if (query.q) {
    const regex = new RegExp(query.q, 'i');
    filter.$or = [{ name: regex }, { department: regex }, { skills: regex }];
  }

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);

  return {
    items: users,
    pagination: buildPaginationMeta({ total, page, limit }),
  };
};

export const getUserById = async (currentUser, targetUserId) => {
  const user = await User.findById(targetUserId).populate('collegeId', 'name code');
  if (!user || !user.isActive) {
    throw new AppError(404, 'User not found');
  }

  assertSameCollege(currentUser, user.collegeId?._id || user.collegeId);
  return user;
};

export const updateOwnProfile = async (userId, payload) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { $set: payload },
    { new: true, runValidators: true }
  );

  if (!user) {
    throw new AppError(404, 'User not found');
  }

  return user;
};
