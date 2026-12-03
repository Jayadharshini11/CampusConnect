import Report from '../models/Report.model.js';
import { ROLES } from '../constants/roles.js';
import { AppError } from '../utils/AppError.js';
import { assertSameCollege } from '../middleware/auth.middleware.js';
import { buildPaginationMeta, getPaginationParams } from '../utils/pagination.js';

export const createReport = async (currentUser, payload) => {
  return Report.create({
    ...payload,
    collegeId: currentUser.collegeId,
    reporterId: currentUser.id,
  });
};

export const listReports = async (currentUser, query = {}) => {
  const { page, limit, skip } = getPaginationParams(query);
  const filter = {};

  if (currentUser.role === ROLES.SUPER_ADMIN) {
    if (query.collegeId) filter.collegeId = query.collegeId;
  } else {
    filter.collegeId = currentUser.collegeId;
  }

  if (query.status) filter.status = query.status;

  const [items, total] = await Promise.all([
    Report.find(filter)
      .populate('reporterId', 'name email')
      .populate('reviewedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Report.countDocuments(filter),
  ]);

  return { items, pagination: buildPaginationMeta({ total, page, limit }) };
};

export const resolveReport = async (currentUser, reportId, { status, resolutionNote }) => {
  const report = await Report.findById(reportId);
  if (!report) {
    throw new AppError(404, 'Report not found');
  }

  assertSameCollege(currentUser, report.collegeId);

  report.status = status;
  report.reviewedBy = currentUser.id;
  if (resolutionNote !== undefined) {
    report.resolutionNote = resolutionNote;
  }
  await report.save();

  return report;
};
