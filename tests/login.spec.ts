import{test, Expect, expect} from '@playwright/test'
import{env} from '../src/config/env'
import {Loginpage} from '../src/pages/Loginpage';

test('Admin can login @smoke', async ({page}) => {
  const loginpage = new Loginpage(page);

  await loginpage.navigateToURL();

  await expect(await loginpage.getpagelogopath()).toBeVisible()
  await loginpage.loginwithvalidCredantials(env.adminUser, env.adminPass);

  await expect(page).toHaveURL('/web/index.php/dashboard/index');
  await expect(page.getByRole('heading', {name: 'dashboard'})).toBeVisible();

});
