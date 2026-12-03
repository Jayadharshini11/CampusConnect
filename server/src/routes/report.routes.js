import { Router } from 'express';
import * as reportController from '../controllers/report.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { ROLES } from '../constants/roles.js';
import { validate } from '../middleware/validate.middleware.js';
import { createReportSchema, resolveReportSchema } from '../validators/admin.validator.js';

const router = Router();

router.use(authenticate);

router.post('/', validate(createReportSchema), reportController.createReport);
router.get(
  '/',
  authorize(ROLES.COLLEGE_ADMIN, ROLES.SUPER_ADMIN),
  reportController.listReports
);
router.patch(
  '/:id/resolve',
  authorize(ROLES.COLLEGE_ADMIN, ROLES.SUPER_ADMIN),
  validate(resolveReportSchema),
  reportController.resolveReport
);

export default router;
