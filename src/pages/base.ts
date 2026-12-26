import{Page, Locator} from '@playwright/test'

export class base{
    readonly page: Page;
    constructor(page: Page){
        this.page=page;
    }

    /** The OrangeHRM custom dropdown inside the form group with this exact label */
  dropdown(label: string): Locator {
    return this.page.locator('.oxd-input-group')
      .filter({ has: this.page.locator('label', { hasText: new RegExp(`^${label}$`) }) })
      .locator('.oxd-select-text');
  }

  async selectDropdown(label: string, option: string): Promise<void> {
    await this.dropdown(label).click();
    await this.page.getByRole('option', { name: option, exact: true }).click();
  }

  /** The text input inside the form group with this exact label */
input(label: string): Locator {
  return this.page.locator('.oxd-input-group')
    .filter({ has: this.page.locator('label', { hasText: new RegExp(`^${label}$`) }) })
    .locator('input');
}

/** Type into an autocomplete field and pick the matching suggestion */
async selectAutocomplete(field: Locator, text: string): Promise<void> {
  await field.pressSequentially(text, { delay: 50 });
  await this.page.getByRole('option').filter({ hasText: text }).first().click();
}
}
