import{test,expect} from '../src/fixtures'
import{env} from '../src/config/env'

test.use({ storageState: { cookies: [], origins: [] } });   // empty session = logged out

test('Admin can login @smoke', async ({page, loginpage}) => {
  await loginpage.navigateToURL();

  await expect(await loginpage.getpagelogopath()).toBeVisible()
  await loginpage.loginwithvalidCredantials(env.adminUser, env.adminPass);

  await expect(page).toHaveURL('/web/index.php/dashboard/index');
  await expect(page.getByRole('heading', {name: 'dashboard'})).toBeVisible();

});
