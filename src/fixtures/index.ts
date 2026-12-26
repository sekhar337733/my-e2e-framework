import { test as base, expect} from '@playwright/test';
import { Loginpage } from '../pages/Loginpage';
import { Homepage } from '../pages/Homepage';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { BookingApi } from '../api/BookingApi';

type MyFixtures = {
  loginpage: Loginpage;
  homepage: Homepage;
  addEmployeePage: AddEmployeePage;
  employeeListPage: EmployeeListPage;
  bookingApi: BookingApi;
};

export const test = base.extend<MyFixtures>({
  loginpage: async ({ page }, use) => {
    await use(new Loginpage(page));
  },
  homepage: async ({ page }, use) => {
    await use(new Homepage(page));
  },

  addEmployeePage: async ({ page }, use) => {
    await use(new AddEmployeePage(page));    
  },

  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page))
  },

  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));    // request uses the api project's baseURL
  },
});
export { expect };