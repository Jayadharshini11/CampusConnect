import * as adminService from '../services/admin.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const createCollege = async (req, res) => {
  const college = await adminService.createCollege(req.body);
  return sendSuccess(res, { statusCode: 201, message: 'College created', data: { college } });
};

export const listColleges = async (req, res) => {
  const data = await adminService.listColleges(req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Colleges fetched', data });
};

export const createCollegeAdmin = async (req, res) => {
  const admin = await adminService.createCollegeAdmin(req.body);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'College admin created',
    data: { admin },
  });
};

export const suspendUser = async (req, res) => {
  const user = await adminService.setUserSuspension(
    req.user,
    req.params.id,
    req.body.isSuspended
  );
  return sendSuccess(res, {
    statusCode: 200,
    message: user.isSuspended ? 'User suspended' : 'User unsuspended',
    data: { user },
  });
};

export const getPlatformAnalytics = async (_req, res) => {
  const analytics = await adminService.getPlatformAnalytics();
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Platform analytics fetched',
    data: { analytics },
  });
};

export const getCollegeAnalytics = async (req, res) => {
  const analytics = await adminService.getCollegeAnalytics(req.user, req.query);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'College analytics fetched',
    data: { analytics },
  });
};
