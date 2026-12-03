import mongoose from 'mongoose';
import env from './env.js';
import logger from '../utils/logger.js';

mongoose.connection.on('error', (err) => {
  logger.error({ err: err.message }, 'MongoDB connection error');
});

export const getConnectionState = () => {
  return mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
};

export const connect = async (uri = env.mongodbUri) => {
  if (!uri) {
    throw new Error('MONGODB_URI is not configured');
  }

  try {
    const conn = await mongoose.connect(uri);
    logger.info('MongoDB connected');
    return conn;
  } catch (err) {
    logger.error({ err: err.message }, 'MongoDB connection failed');
    throw err;
  }
};

export const disconnect = async () => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      logger.info('MongoDB disconnected');
    }
  } catch (err) {
    logger.error({ err: err.message }, 'MongoDB disconnection failed');
    throw err;
  }
};

export { connect as connectDB, disconnect as disconnectDB };
