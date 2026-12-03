import { Router } from 'express';
import * as projectController from '../controllers/project.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  createProjectSchema,
  updateProjectSchema,
  projectIdParamSchema,
  createJoinRequestSchema,
  respondJoinRequestSchema,
} from '../validators/project.validator.js';

const router = Router();

router.use(authenticate);

router.post('/', validate(createProjectSchema), projectController.createProject);
router.get('/', projectController.listProjects);
router.patch(
  '/join-requests/:requestId/respond',
  validate(respondJoinRequestSchema),
  projectController.respondToJoinRequest
);
router.get('/:id', validate(projectIdParamSchema), projectController.getProjectById);
router.patch('/:id', validate(updateProjectSchema), projectController.updateProject);
router.delete('/:id', validate(projectIdParamSchema), projectController.deleteProject);
router.post(
  '/:id/join-requests',
  validate(createJoinRequestSchema),
  projectController.requestToJoin
);
router.get(
  '/:id/join-requests',
  validate(projectIdParamSchema),
  projectController.listJoinRequests
);

export default router;
