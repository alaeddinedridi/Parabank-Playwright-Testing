import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProfilePage extends BasePage {
  readonly page: Page;
  

  constructor(page: Page) {
    super(page);
    this.page = page;
   
  }

  async waitForPageLoaded() {
    await this.page.waitForURL('**/overview.htm');
  }
}