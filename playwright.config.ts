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
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: env.baseUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 30_000,
    navigationTimeout: 30_000,
  },
  projects: [
  {
    name: 'chromium',
    testIgnore: /.*\.setup\.ts/,
    dependencies: ['setup'],                                // run setup first
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/admin.json',          // start every test logged in
    },
  },
  {
    name: 'setup',
    testMatch: /.*\.setup\.ts/,                             // only the setup file
    use: { ...devices['Desktop Chrome'] },
  },
],
});