import { Locator, Page, expect } from '@playwright/test';
import { base } from './base';

export interface EmployeeSearch {
  employeeName?: string;
  employeeId?: string;
  employmentStatus?: string;
  include?: string;
  supervisorName?: string;
  jobTitle?: string;
  subUnit?: string;
}

export class EmployeeListPage extends base {
  readonly employeeName_Locator: Locator;
  readonly employeeID_Locator: Locator;
  readonly employeeStatus_dropdown_Locator: Locator;
  readonly include_dropdown_Locator: Locator;
  readonly superVisor_Name_Locator: Locator;
  readonly jobTitle_Locator: Locator;
  readonly subUnit_Locator: Locator;
  readonly reset_Locator: Locator;
  readonly search_Locator: Locator;
  readonly resultRows: Locator;

  constructor(page: Page) {
    super(page);
    this.employeeName_Locator            = this.input('Employee Name');
    this.employeeID_Locator              = this.input('Employee Id');
    this.superVisor_Name_Locator         = this.input('Supervisor Name');
    this.employeeStatus_dropdown_Locator = this.dropdown('Employment Status');
    this.include_dropdown_Locator        = this.dropdown('Include');
    this.jobTitle_Locator                = this.dropdown('Job Title');
    this.subUnit_Locator                 = this.dropdown('Sub Unit');
    this.reset_Locator                   = page.getByRole('button', { name: 'Reset' });
    this.search_Locator                  = page.getByRole('button', { name: 'Search' });
    this.resultRows                      = page.locator('.oxd-table-body .oxd-table-card');
  }

  async navigateToURL(): Promise<void> {
    await this.page.goto('./pim/viewEmployeeList');
    await expect(this.search_Locator).toBeVisible({ timeout: 30_000 });
  }

  async searchEmployee(filters: EmployeeSearch): Promise<void> {
    if (filters.employeeName)     await this.selectAutocomplete(this.employeeName_Locator, filters.employeeName);
    if (filters.employeeId)       await this.employeeID_Locator.fill(filters.employeeId);
    if (filters.employmentStatus) await this.selectDropdown('Employment Status', filters.employmentStatus);
    if (filters.include)          await this.selectDropdown('Include', filters.include);
    if (filters.supervisorName)   await this.selectAutocomplete(this.superVisor_Name_Locator, filters.supervisorName);
    if (filters.jobTitle)         await this.selectDropdown('Job Title', filters.jobTitle);
    if (filters.subUnit)          await this.selectDropdown('Sub Unit', filters.subUnit);
    await this.search_Locator.click();
  }
}