import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.model.js';
import * as messageService from '../services/message.service.js';
import logger from '../utils/logger.js';

let ioInstance = null;

export const getIO = () => ioInstance;

export const initSocketServer = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: env.corsOrigins,
      credentials: true,
    },
  });

  io.use(async (socket, next) => {
    try {
      const authToken =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.authorization?.replace(/^Bearer\s+/i, '');

      if (!authToken) {
        return next(new Error('Authentication required'));
      }

      const payload = jwt.verify(authToken, env.jwtAccessSecret);
      const user = await User.findById(payload.sub);

      if (!user || !user.isActive || user.isSuspended) {
        return next(new Error('Account is inactive or suspended'));
      }

      socket.user = {
        id: user._id.toString(),
        role: user.role,
        collegeId: user.collegeId ? user.collegeId.toString() : null,
        name: user.name,
      };

      return next();
    } catch {
      return next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket) => {
    socket.join(`user:${socket.user.id}`);
    if (socket.user.collegeId) {
      socket.join(`college:${socket.user.collegeId}`);
    }

    socket.on('chat:send', async (payload, ack) => {
      try {
        const message = await messageService.sendMessage(socket.user, {
          recipientId: payload?.recipientId,
          content: payload?.content,
        });

        io.to(`user:${payload.recipientId}`).emit('chat:message', { message });
        io.to(`user:${socket.user.id}`).emit('chat:message', { message });

        if (typeof ack === 'function') {
          ack({ success: true, data: { message } });
        }
      } catch (err) {
        logger.warn({ err: err.message, userId: socket.user.id }, 'Socket chat:send failed');
        if (typeof ack === 'function') {
          ack({ success: false, message: err.message || 'Failed to send message' });
        }
      }
    });
  });

  ioInstance = io;
  return io;
};
