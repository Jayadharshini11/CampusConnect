import { Router } from 'express';
import healthRoutes from './health.routes.js';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import connectionRoutes from './connection.routes.js';
import projectRoutes from './project.routes.js';
import teamRoutes from './team.routes.js';
import postRoutes from './post.routes.js';
import eventRoutes from './event.routes.js';
import messageRoutes from './message.routes.js';
import notificationRoutes from './notification.routes.js';
import reportRoutes from './report.routes.js';
import adminRoutes from './admin.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/connections', connectionRoutes);
router.use('/projects', projectRoutes);
router.use('/teams', teamRoutes);
router.use('/posts', postRoutes);
router.use('/events', eventRoutes);
router.use('/messages', messageRoutes);
router.use('/notifications', notificationRoutes);
router.use('/reports', reportRoutes);
router.use('/admin', adminRoutes);

export default router;
