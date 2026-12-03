import { Router } from 'express';
import * as messageController from '../controllers/message.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  sendMessageSchema,
  conversationParamSchema,
} from '../validators/admin.validator.js';

const router = Router();

router.use(authenticate);

router.post('/', validate(sendMessageSchema), messageController.sendMessage);
router.get('/:userId', validate(conversationParamSchema), messageController.getConversation);

export default router;
