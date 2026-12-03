import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    hookTimeout: 60000,
    testTimeout: 30000,
    fileParallelism: false,
    env: {
      NODE_ENV: 'test',
      MONGODB_URI: 'mongodb://127.0.0.1:27017/campusconnect_test_placeholder',
      JWT_ACCESS_SECRET: 'test-only-access-secret-key-at-least-32-chars',
      JWT_REFRESH_SECRET: 'test-only-refresh-secret-key-at-least-32-chars',
    },
  },
});
