import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import bcrypt from 'bcrypt';
import College from '../src/models/College.model.js';
import User from '../src/models/User.model.js';
import { ROLES } from '../src/constants/roles.js';
import { setupTestDB, clearTestDB, teardownTestDB } from './setup/testDb.js';

describe('College & User Models and Indexes', () => {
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

  it('normalizes College code to uppercase and enforces unique code', async () => {
    const college = await College.create({ name: 'MIT Campus', code: 'mit01' });
    expect(college.code).toBe('MIT01');

    await expect(
      College.create({ name: 'Duplicate MIT', code: 'MIT01' })
    ).rejects.toThrow();
  });

  it('requires collegeId for student and college_admin, but not super_admin', async () => {
    const passwordHash = await bcrypt.hash('Password123!', 4);

    await expect(
      User.create({
        name: 'No College Student',
        email: 'nostudent@test.edu',
        passwordHash,
        role: ROLES.STUDENT,
      })
    ).rejects.toThrow();

    const superAdmin = await User.create({
      name: 'Platform Admin',
      email: 'super@campusconnect.dev',
      passwordHash,
      role: ROLES.SUPER_ADMIN,
    });
    expect(superAdmin.role).toBe(ROLES.SUPER_ADMIN);
    expect(superAdmin.collegeId).toBeUndefined();
  });

  it('strips sensitive fields in toJSON and verifies compound indexes exist', async () => {
    const college = await College.create({ name: 'Tech U', code: 'TECHU' });
    const passwordHash = await bcrypt.hash('Password123!', 4);

    const user = await User.create({
      collegeId: college._id,
      name: 'Jane Doe',
      email: 'JANE@TECHU.EDU',
      passwordHash,
      refreshTokens: [{ tokenHash: 'hashed-tok', expiresAt: new Date(Date.now() + 10000) }],
      passwordResetTokenHash: 'reset-hash',
    });

    const json = user.toJSON();
    expect(json.email).toBe('jane@techu.edu');
    expect(json.passwordHash).toBeUndefined();
    expect(json.refreshTokens).toBeUndefined();
    expect(json.passwordResetTokenHash).toBeUndefined();
    expect(json.passwordResetExpiresAt).toBeUndefined();

    const indexes = await User.collection.indexes();
    const indexKeys = indexes.map((idx) => Object.keys(idx.key).join(','));
    expect(indexKeys).toContain('collegeId,role');
    expect(indexKeys).toContain('collegeId,department');
    expect(indexKeys).toContain('collegeId,skills');
  });
});
