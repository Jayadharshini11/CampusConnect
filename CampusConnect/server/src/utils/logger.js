import pino from 'pino';
import env from '../config/env.js';

const logger = pino({
  level: env.logLevel,
  base: { service: 'campusconnect-api', env: env.nodeEnv },
});

export default logger;
