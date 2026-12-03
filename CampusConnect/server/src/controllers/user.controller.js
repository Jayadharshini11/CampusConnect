import * as userService from '../services/user.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const listUsers = async (req, res) => {
  const data = await userService.listUsers(req.user, req.query);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Users fetched',
    data,
  });
};

export const getUserById = async (req, res) => {
  const user = await userService.getUserById(req.user, req.params.id);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'User profile fetched',
    data: { user },
  });
};

export const updateProfile = async (req, res) => {
  const user = await userService.updateOwnProfile(req.user.id, req.body);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Profile updated',
    data: { user },
  });
};
