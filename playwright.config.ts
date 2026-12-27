import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.ci,
  retries: env.ci ? 2 : 1,
  workers: env.ci ? 1 : 2,
  timeout: 60_000,
  expect: { timeout: 10_000 },
    reporter: env.ci
    ? [
        ['github'],
        ['html', { open: 'never' }],
        ['json', { outputFile: 'test-results/results.json' }],
      ]
    : [
        ['list'],
        ['html', { open: 'on-failure' }],
      ],
  use: {
    baseURL: env.baseUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 30_000,
    navigationTimeout: 30_000,
  },
    projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      testIgnore: [/.*\.setup\.ts/, /.*\.api\.spec\.ts/],      // ← UI project skips API tests
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/admin.json' },
    },
    {
      name: 'api',                                            // ← new
      testMatch: /.*\.api\.spec\.ts/,
      use: {
        baseURL: env.bookerUrl,
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});