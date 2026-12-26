import { Locator, Page, expect } from '@playwright/test';
import { base } from './base';

export class AddEmployeePage extends base {
  readonly heading: Locator;
  readonly firstName: Locator;
  readonly middleName: Locator;
  readonly lastName: Locator;
  readonly employeeId: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly successToast: Locator;
  readonly requiredErrors: Locator;

  constructor(page: Page) {
    super(page);
    this.heading        = page.getByRole('heading', { name: 'Add Employee' });
    this.firstName      = page.getByPlaceholder('First Name');
    this.middleName     = page.getByPlaceholder('Middle Name');
    this.lastName       = page.getByPlaceholder('Last Name');
    this.employeeId     = this.input('Employee Id');
    this.saveButton     = page.getByRole('button', { name: 'Save' });
    this.cancelButton   = page.getByRole('button', { name: 'Cancel' });
    this.successToast   = page.getByText('Successfully Saved');
    this.requiredErrors = page.getByText('Required', { exact: true });
  }

  async navigateToURL(): Promise<void> {
    await this.page.goto('./pim/addEmployee');
    await expect(this.heading).toBeVisible({ timeout: 30_000 });
  }

  async fillForm(firstName: string, lastName: string, id: string, middleName: string = ''): Promise<void> {
    await this.firstName.fill(firstName);
    await this.middleName.fill(middleName);
    await this.lastName.fill(lastName);
    await this.employeeId.fill(id);
  }

  async addEmployee(firstName: string, lastName: string, id: string, middleName: string = ''): Promise<void> {
    await this.fillForm(firstName, lastName, id, middleName);
    await this.saveButton.click();
  }
}