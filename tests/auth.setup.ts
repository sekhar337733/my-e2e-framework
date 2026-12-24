import { test as setup, expect } from '../src/fixtures';
import { env } from '../src/config/env';

const authFile = 'playwright/.auth/admin.json';

setup('log in as Admin', async ({ page, loginpage }) => {
  await loginpage.navigateToURL();
  await loginpage.loginwithvalidCredantials(env.adminUser, env.adminPass);
  await expect(page).toHaveURL(/dashboard/, { timeout: 30_000 });

  await page.context().storageState({ path: authFile });   // save the logged-in session
});

