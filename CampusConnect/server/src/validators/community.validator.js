import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createPostSchema = z.object({
  body: z.object({
    title: z.string().trim().min(3).max(150),
    content: z.string().trim().min(1).max(5000),
    category: z.enum(['general', 'announcement', 'idea', 'opportunity']).optional(),
    tags: z.array(z.string().trim().min(1).max(40)).max(10).optional(),
  }),
});

export const postIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid post id') }),
});

export const createCommentSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid post id') }),
  body: z.object({
    content: z.string().trim().min(1).max(1000),
  }),
});

export const createEventSchema = z.object({
  body: z
    .object({
      title: z.string().trim().min(3).max(150),
      description: z.string().trim().min(10).max(2000),
      location: z.string().trim().min(2).max(200),
      startsAt: z.coerce.date(),
      endsAt: z.coerce.date(),
      capacity: z.coerce.number().int().min(1).max(10000).optional(),
    })
    .refine((data) => data.endsAt > data.startsAt, {
      message: 'endsAt must be after startsAt',
      path: ['endsAt'],
    }),
});

export const eventIdParamSchema = z.object({
  params: z.object({ id: z.string().regex(objectIdRegex, 'Invalid event id') }),
});
