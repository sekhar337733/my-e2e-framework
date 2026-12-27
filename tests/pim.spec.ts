import { test, expect } from '../src/fixtures';
import { env } from '../src/config/env';
import { uniqueId, loadEmployees } from '../src/utils/test-data';



const employees = loadEmployees(env.dataSource);

test.describe('PIM - Add Employee', () => {

  // ✅ Positive: add an employee, then find them by ID
    for (const data of employees.positive) {
    test(`add employee [${env.dataSource}] - ${data.name} @regression`, async ({ addEmployeePage, employeeListPage }) => {
      const id = uniqueId();
      test.info().annotations.push({ type: 'employeeId', description: id });

      await test.step('Add the employee', async () => {
        await addEmployeePage.navigateToURL();
        await addEmployeePage.addEmployee(data.firstName, data.lastName, id);
        await expect(addEmployeePage.successToast).toBeVisible();
      });

      await test.step('Find the employee by ID', async () => {
        await employeeListPage.navigateToURL();
        await employeeListPage.searchEmployee({ employeeId: id });
        await expect(employeeListPage.resultRows).toHaveCount(1);
        await expect(employeeListPage.resultRows.first()).toContainText(data.firstName);
      });
    });
  }

  // ❌ Negative: empty required fields show "Required"
  for (const data of employees.negative) {
    test(`validation - ${data.name} @regression`, async ({ addEmployeePage }) => {
      await addEmployeePage.navigateToURL();
      await addEmployeePage.fillForm(data.firstName, data.lastName, uniqueId());
      await addEmployeePage.saveButton.click();

      await expect(addEmployeePage.requiredErrors).toHaveCount(data.errors ?? 0);
    });
  }
});