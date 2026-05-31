import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';


test.describe('Login Tests', () => {
  test('successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const profilePage = new ProfilePage(page);

    await loginPage.goto('https://parabank.parasoft.com/');

    await loginPage.login(
      'standard_user',
      'secret_password'
    );

    await page.waitForURL('**/overview.htm');

    const title = await profilePage.getTitle();
    expect(title).toBe('ParaBank | Accounts Overview');

   
  });

  test('invalid login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto('https://parabank.parasoft.com/');

    await loginPage.login(
      '',
      ''
    );


    const error = await loginPage.getErrorMessage();
    console.log('Error message:', error);
    expect(error).toBe('Please enter a username and password.');
  });
});