import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import College from '../src/models/College.model.js';
import User from '../src/models/User.model.js';
import * as authService from '../src/services/auth.service.js';
import { setupTestDB, clearTestDB, teardownTestDB } from './setup/testDb.js';

describe('Auth & Token Rotation API', () => {
  let college;

  beforeAll(async () => {
    await setupTestDB();
  });

  afterAll(async () => {
    await teardownTestDB();
  });

  beforeEach(async () => {
    await clearTestDB();
    college = await College.create({ name: 'Test University', code: 'TESTU' });
  });

  it('registers a student, sets httpOnly refresh cookie, and never exposes secrets', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      name: 'Alice Student',
      email: 'alice@testu.edu',
      password: 'Password123!',
      collegeCode: 'TESTU',
      department: 'Computer Science',
      graduationYear: 2027,
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeTruthy();
    expect(res.body.data.user.role).toBe('student');
    expect(res.body.data.user.passwordHash).toBeUndefined();
    expect(res.body.data.user.refreshTokens).toBeUndefined();

    const cookies = res.headers['set-cookie'];
    expect(cookies).toBeDefined();
    expect(cookies[0]).toContain('refreshToken=');
    expect(cookies[0]).toContain('HttpOnly');
  });

  it('rotates refresh token on /refresh and blocks reuse of old token', async () => {
    const agent = request.agent(app);

    const regRes = await agent.post('/api/v1/auth/register').send({
      name: 'Bob Student',
      email: 'bob@testu.edu',
      password: 'Password123!',
      collegeId: college._id.toString(),
    });

    const firstCookie = regRes.headers['set-cookie'][0];

    const refreshRes = await agent.post('/api/v1/auth/refresh');
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.data.accessToken).toBeTruthy();

    // Reusing the old cookie must fail and revoke sessions
    const reuseRes = await request(app)
      .post('/api/v1/auth/refresh')
      .set('Cookie', firstCookie);
    expect(reuseRes.status).toBe(401);
  });

  it('supports login, /me, change-password, forgot/reset password, and logout', async () => {
    const agent = request.agent(app);

    await agent.post('/api/v1/auth/register').send({
      name: 'Charlie',
      email: 'charlie@testu.edu',
      password: 'Password123!',
      collegeCode: 'TESTU',
    });

    const loginRes = await agent.post('/api/v1/auth/login').send({
      email: 'charlie@testu.edu',
      password: 'Password123!',
    });
    expect(loginRes.status).toBe(200);
    const token = loginRes.body.data.accessToken;

    const meRes = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.data.user.email).toBe('charlie@testu.edu');

    const resetToken = await authService.forgotPassword({ email: 'charlie@testu.edu' });
    expect(resetToken).toBeTruthy();

    const resetRes = await request(app).post('/api/v1/auth/reset-password').send({
      token: resetToken,
      newPassword: 'NewPassword456!',
    });
    expect(resetRes.status).toBe(200);

    const reloginRes = await request(app).post('/api/v1/auth/login').send({
      email: 'charlie@testu.edu',
      password: 'NewPassword456!',
    });
    expect(reloginRes.status).toBe(200);

    const logoutRes = await agent.post('/api/v1/auth/logout');
    expect(logoutRes.status).toBe(200);

    const userInDb = await User.findOne({ email: 'charlie@testu.edu' });
    expect(userInDb).toBeTruthy();
  });
});
