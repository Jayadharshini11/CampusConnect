import env from '../config/env.js';
import { getConnectionState } from '../config/db.js';

export const getHealthStatus = () => {
  return {
    status: 'ok',
    database: getConnectionState(),
    environment: env.nodeEnv,
    uptime: Number(process.uptime().toFixed(2)),
    timestamp: new Date().toISOString(),
  };
};
