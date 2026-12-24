import{ env } from '../src/config/env';
import{ test, expect} from '../src/fixtures'
import { TIMEOUT } from 'node:dns';

test.beforeEach(async ({page}) =>{
  await page.goto('./dashboard/index');                       // already logged in, so just open it
  await expect(page).toHaveURL(/dashboard/, { timeout: 30_000 });
});

test('home page opens after login @smoke', async ({homepage}) => {
    await expect(homepage.search).toBeVisible({timeout:30_000});
});

test('side menus details @smoke', async ({homepage}) => {
    await homepage.sideMenuCountandNames();
});
