import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import College from '../src/models/College.js';
import User from '../src/models/User.js';
import { ROLES } from '../src/constants/roles.js';
import { setupTestDB, clearTestDB, teardownTestDB } from './setup/testDb.js';

describe('College.js and User.js Models', () => {
  beforeAll(async () => {
    await setupTestDB();
    await College.syncIndexes();
    await User.syncIndexes();
  });

  afterAll(async () => {
    await teardownTestDB();
  });

  beforeEach(async () => {
    await clearTestDB();
  });

  it('requires College name and code and rejects duplicate college code', async () => {
    await expect(College.create({ name: 'Missing Code' })).rejects.toThrow();
    await expect(College.create({ code: 'MISSNAME' })).rejects.toThrow();

    const college = await College.create({
      name: '  State Engineering College  ',
      code: 'sec01',
      emailDomain: 'SEC.EDU',
    });
    expect(college.name).toBe('State Engineering College');
    expect(college.code).toBe('SEC01');
    expect(college.emailDomain).toBe('sec.edu');
    expect(college.isActive).toBe(true);

    await expect(
      College.create({ name: 'Duplicate SEC', code: 'SEC01' })
    ).rejects.toThrow();
  });

  it('enforces User required fields, collegeId by role, academicYear range, and invalid role', async () => {
    const college = await College.create({ name: 'City University', code: 'CITYU' });

    // Missing fullName / email / passwordHash
    await expect(
      User.create({ email: 'a@cityu.edu', passwordHash: 'hash', collegeId: college._id })
    ).rejects.toThrow();

    // Missing collegeId for student and college_admin
    await expect(
      User.create({
        fullName: 'No College Student',
        email: 's1@cityu.edu',
        passwordHash: 'hash',
        role: ROLES.STUDENT,
      })
    ).rejects.toThrow();

    await expect(
      User.create({
        fullName: 'No College Admin',
        email: 'admin@cityu.edu',
        passwordHash: 'hash',
        role: ROLES.COLLEGE_ADMIN,
      })
    ).rejects.toThrow();

    // Optional collegeId for super_admin
    const superAdmin = await User.create({
      fullName: 'Super Admin',
      email: 'super@campusconnect.dev',
      passwordHash: 'hash',
      role: ROLES.SUPER_ADMIN,
    });
    expect(superAdmin.role).toBe(ROLES.SUPER_ADMIN);
    expect(superAdmin.collegeId).toBeUndefined();

    // Invalid role rejected
    await expect(
      User.create({
        fullName: 'Bad Role',
        email: 'badrole@cityu.edu',
        passwordHash: 'hash',
        collegeId: college._id,
        role: 'moderator',
      })
    ).rejects.toThrow();

    // academicYear out of bounds (1-6)
    await expect(
      User.create({
        fullName: 'Bad Year',
        email: 'badyear@cityu.edu',
        passwordHash: 'hash',
        collegeId: college._id,
        academicYear: 7,
      })
    ).rejects.toThrow();
  });

  it('rejects duplicate email and removes passwordHash, refreshTokenHash, and __v in toJSON', async () => {
    const college = await College.create({ name: 'Metro Tech', code: 'MTECH' });

    const user = await User.create({
      fullName: 'Priya Sharma',
      email: 'PRIYA@MTECH.EDU',
      passwordHash: '$2b$10$hashedpasswordvalue',
      refreshTokenHash: 'sha256-refresh-hash',
      collegeId: college._id,
      department: 'Computer Science',
      academicYear: 3,
    });

    const json = user.toJSON();
    expect(json.email).toBe('priya@mtech.edu');
    expect(json.role).toBe(ROLES.STUDENT);
    expect(json.passwordHash).toBeUndefined();
    expect(json.refreshTokenHash).toBeUndefined();
    expect(json.__v).toBeUndefined();

    await expect(
      User.create({
        fullName: 'Duplicate Email',
        email: 'priya@mtech.edu',
        passwordHash: 'another-hash',
        collegeId: college._id,
      })
    ).rejects.toThrow();
  });
});
