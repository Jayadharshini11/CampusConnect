import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const registerSchema = z.object({
  body: z
    .object({
      name: z.string().trim().min(2).max(100),
      email: z.string().trim().email().toLowerCase(),
      password: z.string().min(8).max(128),
      collegeId: z.string().regex(objectIdRegex, 'Invalid collegeId').optional(),
      collegeCode: z.string().trim().min(2).max(20).optional(),
      collegeName: z.string().trim().min(2).max(150).optional(),
      department: z.string().trim().max(100).optional(),
      degree: z.string().trim().max(50).optional(),
      registerNumber: z.string().trim().max(50).optional(),
      phone: z.string().trim().max(20).optional(),
      graduationYear: z.coerce.number().int().min(2000).max(2100).optional(),
    })
    .refine((data) => data.collegeId || data.collegeCode, {
      message: 'Either collegeId or collegeCode is required',
      path: ['collegeId'],
    }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(1),
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8).max(128),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.string().trim().email().toLowerCase(),
  }),
});

export const resetPasswordSchema = z.object({
  body: z.object({
    token: z.string().min(1),
    newPassword: z.string().min(8).max(128),
  }),
});
