import { Router } from 'express';
import * as connectionController from '../controllers/connection.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  sendConnectionSchema,
  respondConnectionSchema,
  connectionIdParamSchema,
} from '../validators/connection.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', connectionController.listConnections);
router.get('/requests', connectionController.listIncomingRequests);
router.post(
  '/request/:recipientId',
  validate(sendConnectionSchema),
  connectionController.sendRequest
);
router.patch(
  '/:id/respond',
  validate(respondConnectionSchema),
  connectionController.respondToRequest
);
router.delete('/:id', validate(connectionIdParamSchema), connectionController.removeConnection);

export default router;
