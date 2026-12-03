import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app.js';
import { validateEnv } from '../src/config/env.js';
import { connect, disconnect, getConnectionState } from '../src/config/db.js';

describe('Environment Validation & MongoDB Connection', () => {
  let mongoServer;

  const validRawEnv = {
    NODE_ENV: 'test',
    PORT: '5000',
    MONGODB_URI: 'mongodb://localhost:27017/testdb',
    JWT_ACCESS_SECRET: 'a-very-strong-access-secret-key-32-chars!',
    JWT_REFRESH_SECRET: 'another-strong-refresh-secret-key-32-chars!',
  };

  afterAll(async () => {
    await disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it('rejects missing MONGODB_URI without exposing values', () => {
    const { MONGODB_URI: _removed, ...rest } = validRawEnv;
    const res = validateEnv(rest);
    expect(res.success).toBe(false);
    expect(res.errors.some((e) => e.field === 'MONGODB_URI')).toBe(true);
  });

  it('rejects JWT secrets shorter than 32 characters', () => {
    const res = validateEnv({
      ...validRawEnv,
      JWT_ACCESS_SECRET: 'too-short',
      JWT_REFRESH_SECRET: 'also-too-short',
    });
    expect(res.success).toBe(false);
    expect(res.errors.some((e) => e.field === 'JWT_ACCESS_SECRET')).toBe(true);
    expect(res.errors.some((e) => e.field === 'JWT_REFRESH_SECRET')).toBe(true);
  });

  it('rejects identical JWT access and refresh secrets', () => {
    const sameSecret = 'same-very-strong-secret-key-at-least-32-chars';
    const res = validateEnv({
      ...validRawEnv,
      JWT_ACCESS_SECRET: sameSecret,
      JWT_REFRESH_SECRET: sameSecret,
    });
    expect(res.success).toBe(false);
    expect(
      res.errors.some((e) => e.message.includes('must be different'))
    ).toBe(true);
  });

  it('rejects secrets containing "replace-with"', () => {
    const res = validateEnv({
      ...validRawEnv,
      JWT_ACCESS_SECRET: 'replace-with-a-strong-random-32-char-access-secret',
    });
    expect(res.success).toBe(false);
    expect(res.errors.some((e) => e.field === 'JWT_ACCESS_SECRET')).toBe(true);
  });

  it('connects to mongodb-memory-server, updates health state, and disconnects cleanly', async () => {
    mongoServer = await MongoMemoryServer.create({
      instance: { launchTimeout: 60000 },
    });
    await connect(mongoServer.getUri());
    expect(getConnectionState()).toBe('connected');

    const healthConnected = await request(app).get('/api/v1/health');
    expect(healthConnected.status).toBe(200);
    expect(healthConnected.body.data.database).toBe('connected');

    await disconnect();
    expect(getConnectionState()).toBe('disconnected');

    const healthDisconnected = await request(app).get('/api/v1/health');
    expect(healthDisconnected.status).toBe(200);
    expect(healthDisconnected.body.data.database).toBe('disconnected');
  });
});
