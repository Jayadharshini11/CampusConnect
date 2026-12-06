import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const sendConnectionSchema = z.object({
  params: z.object({
    recipientId: z.string().regex(objectIdRegex, 'Invalid recipientId'),
  }),
});

export const respondConnectionSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid connection id'),
  }),
  body: z.object({
    action: z.enum(['accept', 'reject']),
  }),
});

export const connectionIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid connection id'),
  }),
});
