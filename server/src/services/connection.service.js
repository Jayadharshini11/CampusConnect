import Connection from '../models/Connection.model.js';
import User from '../models/User.model.js';
import { CONNECTION_STATUS } from '../constants/statuses.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const sendRequest = async (currentUser, recipientId) => {
  if (currentUser.id === recipientId) {
    throw new AppError(400, 'Cannot send connection request to yourself');
  }

  const recipient = await User.findById(recipientId);
  if (!recipient || !recipient.isActive || recipient.isSuspended) {
    throw new AppError(404, 'Recipient user not found');
  }

  assertSameCollege(currentUser, recipient.collegeId);

  const existing = await Connection.findOne({
    $or: [
      { requesterId: currentUser.id, recipientId },
      { requesterId: recipientId, recipientId: currentUser.id },
    ],
  });

  if (existing) {
    if (existing.status === CONNECTION_STATUS.ACCEPTED) {
      throw new AppError(409, 'Users are already connected');
    }
    if (existing.status === CONNECTION_STATUS.PENDING) {
      throw new AppError(409, 'A pending connection request already exists');
    }
    existing.requesterId = currentUser.id;
    existing.recipientId = recipientId;
    existing.status = CONNECTION_STATUS.PENDING;
    await existing.save();
    return existing;
  }

  const connection = await Connection.create({
    collegeId: currentUser.collegeId,
    requesterId: currentUser.id,
    recipientId,
    status: CONNECTION_STATUS.PENDING,
  });

  return connection;
};

export const respondToRequest = async (currentUser, connectionId, action) => {
  const connection = await Connection.findById(connectionId);
  if (!connection) {
    throw new AppError(404, 'Connection request not found');
  }

  assertSameCollege(currentUser, connection.collegeId);

  if (connection.recipientId.toString() !== currentUser.id) {
    throw new AppError(403, 'Only the recipient can respond to this request');
  }

  if (connection.status !== CONNECTION_STATUS.PENDING) {
    throw new AppError(400, 'Connection request has already been processed');
  }

  connection.status =
    action === 'accept' ? CONNECTION_STATUS.ACCEPTED : CONNECTION_STATUS.REJECTED;
  await connection.save();

  return connection;
};

export const listConnections = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);

  const filter = {
    collegeId: currentUser.collegeId,
    status: CONNECTION_STATUS.ACCEPTED,
    $or: [{ requesterId: currentUser.id }, { recipientId: currentUser.id }],
  };

  const [items, total] = await Promise.all([
    Connection.find(filter)
      .populate('requesterId', 'name email department graduationYear skills avatarUrl')
      .populate('recipientId', 'name email department graduationYear skills avatarUrl')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit),
    Connection.countDocuments(filter),
  ]);

  return {
    items,
    pagination: buildPaginationMeta({ total, page, limit }),
  };
};

export const listIncomingRequests = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);

  const filter = {
    collegeId: currentUser.collegeId,
    recipientId: currentUser.id,
    status: CONNECTION_STATUS.PENDING,
  };

  const [items, total] = await Promise.all([
    Connection.find(filter)
      .populate('requesterId', 'name email department graduationYear skills avatarUrl')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Connection.countDocuments(filter),
  ]);

  return {
    items,
    pagination: buildPaginationMeta({ total, page, limit }),
  };
};

export const removeConnection = async (currentUser, connectionId) => {
  const connection = await Connection.findById(connectionId);
  if (!connection) {
    throw new AppError(404, 'Connection not found');
  }

  assertSameCollege(currentUser, connection.collegeId);

  const isParticipant =
    connection.requesterId.toString() === currentUser.id ||
    connection.recipientId.toString() === currentUser.id;

  if (!isParticipant) {
    throw new AppError(403, 'Not authorized to remove this connection');
  }

  await connection.deleteOne();
};
