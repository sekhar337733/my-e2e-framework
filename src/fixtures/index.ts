import { test as base } from '@playwright/test';
import { Loginpage } from '../pages/Loginpage';
import { Homepage } from '../pages/Homepage';

type MyFixtures = {
  loginpage: Loginpage;
  homepage: Homepage;
};

export const test = base.extend<MyFixtures>({
  loginpage: async ({ page }, use) => {
    await use(new Loginpage(page));
  },
  homepage: async ({ page }, use) => {
    await use(new Homepage(page));
  },
});

export { expect } from '@playwright/test';