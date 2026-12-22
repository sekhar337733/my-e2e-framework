import{test, Expect, expect} from '@playwright/test'
import{env} from '../src/config/env'

test('Admin can login @smoke', async ({page}) => {
 await page.goto("./auth/login");
  await page.getByPlaceholder('Username').fill(env.adminUser);
  await page.getByPlaceholder('Password').fill(env.adminPass);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('/web/index.php/dashboard/index');

  await expect(page.getByRole('heading', {name: 'dashboard'})).toBeVisible();

});
