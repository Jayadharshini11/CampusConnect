import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.model.js';
import { AppError } from '../utils/AppError.js';
import { ROLES } from '../constants/roles.js';

export const authenticate = async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError(401, 'Authentication required'));
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return next(new AppError(401, 'Authentication required'));
  }

  const payload = jwt.verify(token, env.jwtAccessSecret);
  const user = await User.findById(payload.sub);

  if (!user || !user.isActive || user.isSuspended) {
    return next(new AppError(401, 'Account is inactive or suspended'));
  }

  req.user = {
    id: user._id.toString(),
    role: user.role,
    collegeId: user.collegeId ? user.collegeId.toString() : null,
    name: user.name,
    email: user.email,
  };

  return next();
};

export const authorize = (...allowedRoles) => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError(401, 'Authentication required'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError(403, 'Insufficient permissions'));
    }
    return next();
  };
};

export const assertSameCollege = (user, targetCollegeId) => {
  if (user.role === ROLES.SUPER_ADMIN) {
    return;
  }
  if (!user.collegeId || !targetCollegeId || user.collegeId !== targetCollegeId.toString()) {
    throw new AppError(403, 'Cross-college access is denied');
  }
};
