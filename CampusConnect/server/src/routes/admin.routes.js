import { Router } from 'express';
import * as adminController from '../controllers/admin.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { ROLES } from '../constants/roles.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  createCollegeSchema,
  createCollegeAdminSchema,
  suspendUserSchema,
} from '../validators/admin.validator.js';

const router = Router();

router.use(authenticate);

router.post(
  '/colleges',
  authorize(ROLES.SUPER_ADMIN),
  validate(createCollegeSchema),
  adminController.createCollege
);
router.get('/colleges', authorize(ROLES.SUPER_ADMIN), adminController.listColleges);
router.post(
  '/college-admins',
  authorize(ROLES.SUPER_ADMIN),
  validate(createCollegeAdminSchema),
  adminController.createCollegeAdmin
);
router.get(
  '/analytics',
  authorize(ROLES.SUPER_ADMIN),
  adminController.getPlatformAnalytics
);

router.patch(
  '/users/:id/suspend',
  authorize(ROLES.COLLEGE_ADMIN, ROLES.SUPER_ADMIN),
  validate(suspendUserSchema),
  adminController.suspendUser
);
router.get(
  '/college-analytics',
  authorize(ROLES.COLLEGE_ADMIN, ROLES.SUPER_ADMIN),
  adminController.getCollegeAnalytics
);

export default router;
