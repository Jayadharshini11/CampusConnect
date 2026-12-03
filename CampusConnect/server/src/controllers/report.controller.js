import * as reportService from '../services/report.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const createReport = async (req, res) => {
  const report = await reportService.createReport(req.user, req.body);
  return sendSuccess(res, { statusCode: 201, message: 'Report submitted', data: { report } });
};

export const listReports = async (req, res) => {
  const data = await reportService.listReports(req.user, req.query);
  return sendSuccess(res, { statusCode: 200, message: 'Reports fetched', data });
};

export const resolveReport = async (req, res) => {
  const report = await reportService.resolveReport(req.user, req.params.id, req.body);
  return sendSuccess(res, { statusCode: 200, message: 'Report updated', data: { report } });
};
