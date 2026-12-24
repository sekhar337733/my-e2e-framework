
import { expect, Locator, type Page } from '@playwright/test'
export class Loginpage{

    readonly page : Page;
    readonly pagelogo : Locator;
    readonly loginfunname : Locator;
    readonly username : Locator;
    readonly password : Locator;
    readonly login : Locator;

     constructor(page: Page){
        this.page = page;
        this.pagelogo = page.locator('.orangehrm-login-branding')
        this.loginfunname = page.locator('h5=Login');
        this.username = page.locator('css=input[name=username]');
        this.password = page.locator('css=input[name=password]')
        this.login = page.locator('css=button[type=submit]');
     }

     async navigateToURL(): Promise<void>{
        await this.page.goto('./auth/login');
        await expect(this.username).toBeVisible({timeout:30_000});
     }

     async getpagelogopath(): Promise<Locator>{
        return this.pagelogo;
     }

     async loginwithvalidCredantials(user: string, pass: string): Promise<void>{
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.login.click();
     }
}


