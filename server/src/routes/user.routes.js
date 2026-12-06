import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { updateProfileSchema, userIdParamSchema } from '../validators/user.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', userController.listUsers);
router.patch('/me', validate(updateProfileSchema), userController.updateProfile);
router.get('/:id', validate(userIdParamSchema), userController.getUserById);

export default router;
