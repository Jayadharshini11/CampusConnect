import { Router } from 'express';
import * as eventController from '../controllers/event.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createEventSchema, eventIdParamSchema } from '../validators/community.validator.js';

const router = Router();

router.use(authenticate);

router.post('/', validate(createEventSchema), eventController.createEvent);
router.get('/', eventController.listEvents);
router.get('/:id', validate(eventIdParamSchema), eventController.getEventById);
router.post('/:id/register', validate(eventIdParamSchema), eventController.registerForEvent);
router.delete(
  '/:id/register',
  validate(eventIdParamSchema),
  eventController.unregisterFromEvent
);

export default router;
