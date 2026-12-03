import http from 'node:http';
import app from './app.js';
import env from './config/env.js';
import { connect, disconnect } from './config/db.js';
import { initSocketServer } from './sockets/index.js';
import logger from './utils/logger.js';

const httpServer = http.createServer(app);
initSocketServer(httpServer);

const shutdown = async (signal) => {
  logger.info({ signal }, 'Graceful shutdown initiated');
  httpServer.close(async () => {
    try {
      await disconnect();
      process.exit(0);
    } catch {
      process.exit(1);
    }
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

const startServer = async () => {
  try {
    await connect();
    httpServer.listen(env.port, () => {
      logger.info({ port: env.port, env: env.nodeEnv }, 'CampusConnect API server started');
    });
  } catch (err) {
    logger.error({ err: err.message }, 'Failed to start CampusConnect API server');
    process.exit(1);
  }
};

startServer();

export default httpServer;
