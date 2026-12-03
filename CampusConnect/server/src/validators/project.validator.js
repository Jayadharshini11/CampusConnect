import { z } from 'zod';
import { PROJECT_STATUS } from '../constants/statuses.js';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().trim().min(3).max(120),
    description: z.string().trim().min(10).max(2000),
    techStack: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
    tags: z.array(z.string().trim().min(1).max(40)).max(15).optional(),
    maxMembers: z.coerce.number().int().min(1).max(50).optional(),
    repoUrl: z.string().trim().url().optional().or(z.literal('')),
  }),
});

export const updateProjectSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid project id') }),
  body: z.object({
    title: z.string().trim().min(3).max(120).optional(),
    description: z.string().trim().min(10).max(2000).optional(),
    techStack: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
    tags: z.array(z.string().trim().min(1).max(40)).max(15).optional(),
    status: z.enum(Object.values(PROJECT_STATUS)).optional(),
    maxMembers: z.coerce.number().int().min(1).max(50).optional(),
    repoUrl: z.string().trim().url().optional().or(z.literal('')),
  }),
});

export const projectIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid project id') }),
});

export const createJoinRequestSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid project id') }),
  body: z.object({
    message: z.string().trim().max(500).optional(),
  }),
});

export const respondJoinRequestSchema = z.object({
  params: z.object({ requestId: z.string().regex(objectIdRegex, 'Invalid request id') }),
  body: z.object({
    action: z.enum(['accept', 'reject']),
  }),
});
