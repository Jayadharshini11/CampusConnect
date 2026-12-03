import Notification from '../models/Notification.model.js';
import { AppError } from '../utils/AppError.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const createNotification = async ({
  collegeId,
  userId,
  type,
  title,
  body = '',
  metadata = {},
}) => {
  return Notification.create({ collegeId, userId, type, title, body, metadata });
};

export const listNotifications = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);
  const filter = { userId: currentUser.id };
  if (query.unreadOnly === 'true') {
    filter.isRead = false;
  }

  const [items, total] = await Promise.all([
    Notification.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Notification.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};

export const markAsRead = async (currentUser, notificationId) => {
  const notification = await Notification.findById(notificationId);
  if (!notification) {
    throw new AppError(404, 'Notification not found');
  }
  if (notification.userId.toString() !== currentUser.id) {
    throw new AppError(403, 'Not authorized');
  }

  notification.isRead = true;
  await notification.save();
  return notification;
};

export const markAllAsRead = async (currentUser) => {
  await Notification.updateMany(
    { userId: currentUser.id, isRead: false },
    { $set: { isRead: true } }
  );
};
