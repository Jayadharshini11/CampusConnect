import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const jwtSecretSchema = (name) =>
  z
    .string({ error: `${name} is required` })
    .min(32, `${name} must be at least 32 characters`)
    .refine((val) => !val.includes('replace-with'), {
      message: `${name} must not contain placeholder text "replace-with"`,
    });

export const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(5000),
    MONGODB_URI: z
      .string({ error: 'MONGODB_URI is required' })
      .trim()
      .min(1, 'MONGODB_URI is required'),
    JWT_ACCESS_SECRET: jwtSecretSchema('JWT_ACCESS_SECRET'),
    JWT_REFRESH_SECRET: jwtSecretSchema('JWT_REFRESH_SECRET'),
    JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
    JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
    BCRYPT_ROUNDS: z.coerce.number().int().min(4).max(15).default(10),
    CORS_ORIGINS: z.string().default('http://localhost:5173'),
    LOG_LEVEL: z
      .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
      .default('info'),
  })
  .superRefine((data, ctx) => {
    if (
      data.JWT_ACCESS_SECRET &&
      data.JWT_REFRESH_SECRET &&
      data.JWT_ACCESS_SECRET === data.JWT_REFRESH_SECRET
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['JWT_REFRESH_SECRET'],
        message: 'JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be different',
      });
    }
  });

export const validateEnv = (rawEnv) => {
  const parsed = envSchema.safeParse(rawEnv);
  if (!parsed.success) {
    const errors = parsed.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    return { success: false, errors };
  }

  const corsOrigins = parsed.data.CORS_ORIGINS.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    success: true,
    data: {
      nodeEnv: parsed.data.NODE_ENV,
      port: parsed.data.PORT,
      mongodbUri: parsed.data.MONGODB_URI,
      jwtAccessSecret: parsed.data.JWT_ACCESS_SECRET,
      jwtRefreshSecret: parsed.data.JWT_REFRESH_SECRET,
      jwtAccessExpiresIn: parsed.data.JWT_ACCESS_EXPIRES_IN,
      jwtRefreshExpiresIn: parsed.data.JWT_REFRESH_EXPIRES_IN,
      bcryptRounds: parsed.data.NODE_ENV === 'test' ? 4 : parsed.data.BCRYPT_ROUNDS,
      corsOrigins,
      logLevel: parsed.data.NODE_ENV === 'test' ? 'silent' : parsed.data.LOG_LEVEL,
    },
  };
};

const result = validateEnv(process.env);

if (!result.success) {
  console.error('Invalid environment configuration:', JSON.stringify(result.errors));
  process.exit(1);
}

const env = result.data;
export default env;
