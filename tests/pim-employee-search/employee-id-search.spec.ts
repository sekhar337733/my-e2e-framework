// spec: specs/pim-employee-search.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../src/fixtures';

test.describe('PIM Employee List Search', () => {
  test('Find an existing employee by Employee Id', async ({ employeeListPage }) => {
    // 1. Open PIM > Employee List. Do not navigate to Add Employee or any edit action.
    await employeeListPage.navigateToURL();
    await expect(employeeListPage.search_Locator).toBeVisible();
    await expect(employeeListPage.resultRows.first()).toBeVisible();

    // 2. From the currently displayed results, note the Employee Id and name of one row whose Employee Id is not empty.
    let employeeId = '';
    let employeeName = '';
    let firstName = '';
    let lastName = '';

    const rowCount = await employeeListPage.resultRows.count();
    for (let index = 0; index < rowCount; index += 1) {
      const row = employeeListPage.resultRows.nth(index);
      const cells = row.locator('.oxd-table-cell');
      const visibleId = (await cells.nth(1).textContent())?.trim() ?? '';

      if (visibleId) {
        employeeId = visibleId;
        firstName = (await cells.nth(2).textContent())?.trim() ?? '';
        lastName = (await cells.nth(3).textContent())?.trim() ?? '';
        employeeName = `${firstName} ${lastName}`.trim();
        break;
      }
    }

    expect(employeeId).not.toBe('');

    // 3. Enter the noted value in Employee Id and click Search.
    await employeeListPage.employeeID_Locator.fill(employeeId);
    await employeeListPage.search_Locator.click();

    await expect(employeeListPage.resultRows.first()).toBeVisible();
    const matchedRows = employeeListPage.resultRows.filter({ hasText: employeeId });
    await expect(matchedRows.first()).toBeVisible();

    const returnedCount = await employeeListPage.resultRows.count();
    for (let index = 0; index < returnedCount; index += 1) {
      const returnedId = ((await employeeListPage.resultRows.nth(index).locator('.oxd-table-cell').nth(1).textContent()) ?? '').trim();
      expect(returnedId).toContain(employeeId);

      if (returnedId === employeeId && employeeName) {
        const returnedCells = employeeListPage.resultRows.nth(index).locator('.oxd-table-cell');
        await expect(returnedCells.nth(2)).toContainText(firstName);
        await expect(returnedCells.nth(3)).toContainText(lastName);
      }
    }
  });
});
