import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { RegisterPage } from './RegisterPage';


export class HomePage extends BasePage {
  readonly page: Page;
  readonly registerLink: Locator;
 

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.registerLink = page.locator('a', { hasText: 'Register' });
  }



  async navigateToRegister() {
    await this.registerLink.click();
    return new RegisterPage(this.page);

  }

}