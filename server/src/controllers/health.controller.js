import { getHealthStatus } from '../services/health.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const getHealth = (req, res) => {
  const data = getHealthStatus();

  return sendSuccess(res, {
    statusCode: 200,
    message: 'CampusConnect API is running',
    data,
  });
};
