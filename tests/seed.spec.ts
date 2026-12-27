import { test, expect } from '../src/fixtures';

test.describe('Seed', () => {
  test('seed', async ({ page }) => {
    // The chromium project already loads the saved login (storageState),
    // so the agents start here, logged in, on the OrangeHRM dashboard.
    await page.goto('./dashboard/index');
    await expect(page).toHaveURL(/dashboard/);
  });
});