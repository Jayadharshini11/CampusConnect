import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(100).optional(),
    department: z.string().trim().max(100).optional(),
    graduationYear: z.coerce.number().int().min(2000).max(2100).optional(),
    bio: z.string().trim().max(500).optional(),
    skills: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
    interests: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
    avatarUrl: z.string().trim().url().optional().or(z.literal('')),
    githubUrl: z.string().trim().url().optional().or(z.literal('')),
    linkedinUrl: z.string().trim().url().optional().or(z.literal('')),
  }),
});

export const userIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid user id'),
  }),
});
