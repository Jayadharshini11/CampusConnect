import * as notificationService from '../services/notification.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const listNotifications = async (req, res) => {
  const data = await notificationService.listNotifications(req.user, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Notifications fetched', data });
};

export const markAsRead = async (req, res) => {
  const notification = await notificationService.markAsRead(req.user, req.params.id);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Notification marked as read',
    data: { notification },
  });
};

export const markAllAsRead = async (req, res) => {
  await notificationService.markAllAsRead(req.user);
  return sendSuccess(res, {
    statusCode: 200,
    message: 'All notifications marked as read',
    data: null,
  });
};
