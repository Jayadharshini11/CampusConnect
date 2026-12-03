import { Router } from 'express';
import * as teamController from '../controllers/team.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  createTeamSchema,
  teamIdParamSchema,
  addTeamMemberSchema,
  removeTeamMemberSchema,
} from '../validators/team.validator.js';

const router = Router();

router.use(authenticate);

router.post('/', validate(createTeamSchema), teamController.createTeam);
router.get('/', teamController.listTeams);
router.get('/:id', validate(teamIdParamSchema), teamController.getTeamById);
router.post('/:id/members', validate(addTeamMemberSchema), teamController.addMember);
router.delete(
  '/:id/members/:userId',
  validate(removeTeamMemberSchema),
  teamController.removeMember
);

export default router;
