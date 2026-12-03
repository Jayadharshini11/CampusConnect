import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import request from 'supertest';
import bcrypt from 'bcrypt';
import app from '../src/app.js';
import College from '../src/models/College.model.js';
import User from '../src/models/User.model.js';
import { ROLES } from '../src/constants/roles.js';
import { setupTestDB, clearTestDB, teardownTestDB } from './setup/testDb.js';

describe('CampusConnect Modules, College Scoping & RBAC', () => {
  let collegeA;
  let collegeB;
  let studentA1;
  let studentA2;
  let studentB1;
  let superAdmin;

  const loginAs = async (email, password = 'Password123!') => {
    const res = await request(app).post('/api/v1/auth/login').send({ email, password });
    return res.body.data.accessToken;
  };

  beforeAll(async () => {
    await setupTestDB();
  });

  afterAll(async () => {
    await teardownTestDB();
  });

  beforeEach(async () => {
    await clearTestDB();

    collegeA = await College.create({ name: 'Alpha College', code: 'ALPHA' });
    collegeB = await College.create({ name: 'Beta College', code: 'BETA' });

    const passwordHash = await bcrypt.hash('Password123!', 4);

    [studentA1, studentA2, studentB1, superAdmin] = await User.create([
      {
        collegeId: collegeA._id,
        name: 'A1 Student',
        email: 'a1@alpha.edu',
        passwordHash,
        role: ROLES.STUDENT,
        department: 'CS',
        skills: ['Node.js', 'React'],
      },
      {
        collegeId: collegeA._id,
        name: 'A2 Student',
        email: 'a2@alpha.edu',
        passwordHash,
        role: ROLES.STUDENT,
        department: 'ECE',
        skills: ['Python'],
      },
      {
        collegeId: collegeB._id,
        name: 'B1 Student',
        email: 'b1@beta.edu',
        passwordHash,
        role: ROLES.STUDENT,
        department: 'CS',
      },
      {
        name: 'Super Admin',
        email: 'super@campusconnect.dev',
        passwordHash,
        role: ROLES.SUPER_ADMIN,
      },
    ]);
  });

  it('enforces college scoping and denies cross-college access', async () => {
    const tokenA1 = await loginAs('a1@alpha.edu');

    // List users only returns College A students
    const listRes = await request(app)
      .get('/api/v1/users?limit=100')
      .set('Authorization', `Bearer ${tokenA1}`);
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.pagination.limit).toBe(50);
    expect(listRes.body.data.items.every((u) => u.collegeId === collegeA._id.toString())).toBe(
      true
    );

    // Accessing College B student profile is denied
    const crossProfile = await request(app)
      .get(`/api/v1/users/${studentB1._id}`)
      .set('Authorization', `Bearer ${tokenA1}`);
    expect(crossProfile.status).toBe(403);

    // Sending connection request to College B student is denied
    const crossConn = await request(app)
      .post(`/api/v1/connections/request/${studentB1._id}`)
      .set('Authorization', `Bearer ${tokenA1}`);
    expect(crossConn.status).toBe(403);
  });

  it('supports connections, projects, join requests, teams, posts, events, messages, notifications', async () => {
    const tokenA1 = await loginAs('a1@alpha.edu');
    const tokenA2 = await loginAs('a2@alpha.edu');

    // Connections
    const connReq = await request(app)
      .post(`/api/v1/connections/request/${studentA2._id}`)
      .set('Authorization', `Bearer ${tokenA1}`);
    expect(connReq.status).toBe(201);
    const connId = connReq.body.data.connection._id;

    const connAccept = await request(app)
      .patch(`/api/v1/connections/${connId}/respond`)
      .set('Authorization', `Bearer ${tokenA2}`)
      .send({ action: 'accept' });
    expect(connAccept.status).toBe(200);

    // Projects & Join Requests
    const projRes = await request(app)
      .post('/api/v1/projects')
      .set('Authorization', `Bearer ${tokenA1}`)
      .send({
        title: 'AI Study Buddy',
        description: 'Collaborative study assistant for campus students.',
        techStack: ['Node.js', 'MongoDB'],
      });
    expect(projRes.status).toBe(201);
    const projectId = projRes.body.data.project._id;

    const joinRes = await request(app)
      .post(`/api/v1/projects/${projectId}/join-requests`)
      .set('Authorization', `Bearer ${tokenA2}`)
      .send({ message: 'I can help with backend!' });
    expect(joinRes.status).toBe(201);
    const joinReqId = joinRes.body.data.joinRequest._id;

    const approveJoin = await request(app)
      .patch(`/api/v1/projects/join-requests/${joinReqId}/respond`)
      .set('Authorization', `Bearer ${tokenA1}`)
      .send({ action: 'accept' });
    expect(approveJoin.status).toBe(200);

    // Teams
    const teamRes = await request(app)
      .post('/api/v1/teams')
      .set('Authorization', `Bearer ${tokenA1}`)
      .send({ name: 'Core Devs', projectId });
    expect(teamRes.status).toBe(201);

    // Posts, Likes, Comments
    const postRes = await request(app)
      .post('/api/v1/posts')
      .set('Authorization', `Bearer ${tokenA1}`)
      .send({ title: 'Welcome', content: 'Let us build together!', category: 'idea' });
    expect(postRes.status).toBe(201);
    const postId = postRes.body.data.post._id;

    const likeRes = await request(app)
      .post(`/api/v1/posts/${postId}/like`)
      .set('Authorization', `Bearer ${tokenA2}`);
    expect(likeRes.status).toBe(200);
    expect(likeRes.body.data).toEqual({ liked: true, likesCount: 1 });

    const commentRes = await request(app)
      .post(`/api/v1/posts/${postId}/comments`)
      .set('Authorization', `Bearer ${tokenA2}`)
      .send({ content: 'Count me in!' });
    expect(commentRes.status).toBe(201);

    // Events
    const startsAt = new Date(Date.now() + 86400000).toISOString();
    const endsAt = new Date(Date.now() + 90000000).toISOString();
    const eventRes = await request(app)
      .post('/api/v1/events')
      .set('Authorization', `Bearer ${tokenA1}`)
      .send({
        title: 'Hackathon Kickoff',
        description: 'Annual campus hackathon orientation session.',
        location: 'Main Auditorium',
        startsAt,
        endsAt,
      });
    expect(eventRes.status).toBe(201);
    const eventId = eventRes.body.data.event._id;

    const regEvent = await request(app)
      .post(`/api/v1/events/${eventId}/register`)
      .set('Authorization', `Bearer ${tokenA2}`);
    expect(regEvent.status).toBe(200);
    expect(regEvent.body.data.attendeesCount).toBe(1);

    // Messages & Notifications
    const msgRes = await request(app)
      .post('/api/v1/messages')
      .set('Authorization', `Bearer ${tokenA1}`)
      .send({ recipientId: studentA2._id.toString(), content: 'Hey A2!' });
    expect(msgRes.status).toBe(201);

    const notifRes = await request(app)
      .get('/api/v1/notifications')
      .set('Authorization', `Bearer ${tokenA2}`);
    expect(notifRes.status).toBe(200);
    expect(notifRes.body.data.items.length).toBe(1);
  });

  it('enforces RBAC for super_admin, college_admin, and reports', async () => {
    const tokenA1 = await loginAs('a1@alpha.edu');
    const tokenSuper = await loginAs('super@campusconnect.dev');

    // Student cannot access admin routes
    const forbiddenAdmin = await request(app)
      .get('/api/v1/admin/analytics')
      .set('Authorization', `Bearer ${tokenA1}`);
    expect(forbiddenAdmin.status).toBe(403);

    // Super admin creates a college_admin for College A
    const createAdminRes = await request(app)
      .post('/api/v1/admin/college-admins')
      .set('Authorization', `Bearer ${tokenSuper}`)
      .send({
        name: 'Alpha Admin',
        email: 'admin@alpha.edu',
        password: 'Password123!',
        collegeId: collegeA._id.toString(),
      });
    expect(createAdminRes.status).toBe(201);

    const tokenCollegeAdmin = await loginAs('admin@alpha.edu');

    // College A admin cannot suspend College B student
    const crossSuspend = await request(app)
      .patch(`/api/v1/admin/users/${studentB1._id}/suspend`)
      .set('Authorization', `Bearer ${tokenCollegeAdmin}`)
      .send({ isSuspended: true });
    expect(crossSuspend.status).toBe(403);

    // College A admin can suspend College A student
    const suspendA2 = await request(app)
      .patch(`/api/v1/admin/users/${studentA2._id}/suspend`)
      .set('Authorization', `Bearer ${tokenCollegeAdmin}`)
      .send({ isSuspended: true });
    expect(suspendA2.status).toBe(200);

    // Student submits report, admin resolves it
    const reportRes = await request(app)
      .post('/api/v1/reports')
      .set('Authorization', `Bearer ${tokenA1}`)
      .send({
        targetType: 'user',
        targetId: studentA2._id.toString(),
        reason: 'Spamming project channels repeatedly',
      });
    expect(reportRes.status).toBe(201);
    const reportId = reportRes.body.data.report._id;

    const resolveRes = await request(app)
      .patch(`/api/v1/reports/${reportId}/resolve`)
      .set('Authorization', `Bearer ${tokenCollegeAdmin}`)
      .send({ status: 'resolved', resolutionNote: 'User suspended' });
    expect(resolveRes.status).toBe(200);

    const analyticsRes = await request(app)
      .get('/api/v1/admin/analytics')
      .set('Authorization', `Bearer ${tokenSuper}`);
    expect(analyticsRes.status).toBe(200);
    expect(analyticsRes.body.data.analytics.colleges).toBe(2);
  });
});
