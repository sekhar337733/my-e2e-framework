import{ env } from '../src/config/env';
import{ test, expect} from '../src/fixtures'
import { TIMEOUT } from 'node:dns';

test.beforeEach(async ({loginpage}) =>{
    await loginpage.navigateToURL();
    await loginpage.loginwithvalidCredantials(env.adminUser, env.adminPass);
});

test('home page opens after login @smoke', async ({homepage}) => {
    await expect(homepage.search).toBeVisible({timeout:30_000});
});

test('side menus details @smoke', async ({homepage}) => {
    await homepage.sideMenuCountandNames();
});
