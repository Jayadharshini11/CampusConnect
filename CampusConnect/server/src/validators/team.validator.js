import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createTeamSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100),
    description: z.string().trim().max(500).optional(),
    projectId: z.string().regex(objectIdRegex, 'Invalid projectId').optional(),
  }),
});

export const teamIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid team id') }),
});

export const addTeamMemberSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid team id') }),
  body: z.object({
    userId: z.string().regex(objectIdRegex, 'Invalid userId'),
    role: z.string().trim().min(1).max(40).optional(),
  }),
});

export const removeTeamMemberSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid team id'),
    userId: z.string().regex(objectIdRegex, 'Invalid userId'),
  }),
});
