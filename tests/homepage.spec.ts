import{test, expect} from '@playwright/test';
import{ env } from '../src/config/env';
import{ Loginpage } from '../src/pages/Loginpage';
import{ Homepage } from '../src/pages/Homepage';

let loginpage: Loginpage;
let homepage: Homepage;

test.beforeEach(async ({page}) =>{
    loginpage = new Loginpage(page);
    homepage = new Homepage(page);

    await loginpage.navigateToURL();
    await loginpage.loginwithvalidCredantials(env.adminUser, env.adminPass);
});

test('home page opens after login @smoke', async ({page}) => {
    await expect(homepage.search).toBeVisible();
});

test('side menus details @smoke', async ({page}) => {
    await homepage.sideMenuCountandNames();
});
