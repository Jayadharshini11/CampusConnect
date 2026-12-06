import Message from '../models/Message.model.js';
import User from '../models/User.model.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';
import { createNotification } from './notification.service.js';

export const sendMessage = async (currentUser, { recipientId, content }) => {
  if (currentUser.id === recipientId) {
    throw new AppError(400, 'Cannot send a message to yourself');
  }

  const recipient = await User.findById(recipientId);
  if (!recipient || !recipient.isActive || recipient.isSuspended) {
    throw new AppError(404, 'Recipient user not found');
  }

  assertSameCollege(currentUser, recipient.collegeId);

  const message = await Message.create({
    collegeId: currentUser.collegeId,
    senderId: currentUser.id,
    recipientId,
    content,
  });

  await createNotification({
    collegeId: currentUser.collegeId,
    userId: recipientId,
    type: 'message',
    title: `New message from ${currentUser.name}`,
    body: content.slice(0, 120),
    metadata: { senderId: currentUser.id, messageId: message._id },
  });

  return message;
};

export const getConversation = async (currentUser, otherUserId, query = {}) => {
  const otherUser = await User.findById(otherUserId);
  if (!otherUser) {
    throw new AppError(404, 'User not found');
  }
  assertSameCollege(currentUser, otherUser.collegeId);

  const { page, limit, skip } = getPaginationParams(query);
  const filter = {
    collegeId: currentUser.collegeId,
    $or: [
      { senderId: currentUser.id, recipientId: otherUserId },
      { senderId: otherUserId, recipientId: currentUser.id },
    ],
  };

  const [items, total] = await Promise.all([
    Message.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Message.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};
