import{test, Expect, type Page, Locator, expect} from '@playwright/test'
import { assert } from 'node:console';
import { basename } from 'node:path';

export class Homepage{
   readonly page:Page;
   readonly search : Locator;
   readonly sidemenu_Xpath : Locator;
   readonly sidemenu_Item : Locator;
   readonly sidemenu_Name : Locator;
   readonly pageName : Locator;

   constructor(page: Page){
        this.page=page;
        this.search = this.page.locator('xpath=//input[@class="oxd-input oxd-input--active"]')
        this.sidemenu_Xpath = this.page.locator('xpath=//nav[@role="navigation"]/div//li/a')
        this.sidemenu_Item = this.page.locator('a.oxd-main-menu-item')
        this.sidemenu_Name = this.page.locator('span.oxd-main-menu-item--name')
        this.pageName = this.page.locator('.oxd-topbar-header-breadcrumb h6')
   }

   async sideMenuCountandNames(): Promise<void>{
        await expect(this.sidemenu_Item).toHaveCount(12)
        const name = await this.sidemenu_Name.allInnerTexts();
        console.log(name)
             
   }

}
