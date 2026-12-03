import { z } from 'zod';
import { REPORT_STATUS, REPORT_TARGET_TYPES } from '../constants/statuses.js';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const sendMessageSchema = z.object({
  body: z.object({
    recipientId: z.string().regex(objectIdRegex, 'Invalid recipientId'),
    content: z.string().trim().min(1).max(2000),
  }),
});

export const conversationParamSchema = z.object({
  params: z.object({
    userId: z.string().regex(objectIdRegex, 'Invalid userId'),
  }),
});

export const notificationIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid notification id'),
  }),
});

export const createReportSchema = z.object({
  body: z.object({
    targetType: z.enum(Object.values(REPORT_TARGET_TYPES)),
    targetId: z.string().regex(objectIdRegex, 'Invalid targetId'),
    reason: z.string().trim().min(5).max(1000),
  }),
});

export const resolveReportSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid report id'),
  }),
  body: z.object({
    status: z.enum([REPORT_STATUS.REVIEWED, REPORT_STATUS.RESOLVED, REPORT_STATUS.DISMISSED]),
    resolutionNote: z.string().trim().max(500).optional(),
  }),
});

export const createCollegeSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(150),
    code: z.string().trim().min(2).max(20).toUpperCase(),
    domain: z.string().trim().lowercase().optional(),
    city: z.string().trim().max(100).optional(),
    state: z.string().trim().max(100).optional(),
  }),
});

export const createCollegeAdminSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(8).max(128),
    collegeId: z.string().regex(objectIdRegex, 'Invalid collegeId'),
  }),
});

export const suspendUserSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid user id'),
  }),
  body: z.object({
    isSuspended: z.boolean(),
  }),
});
