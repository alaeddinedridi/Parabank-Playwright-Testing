import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';

test.describe('Registration Tests', () => {

    test('navigate to register page', async ({ page }) => {

        const homePage = new HomePage(page);

        await page.goto('https://parabank.parasoft.com/');

        const registerPage = await homePage.navigateToRegister();

        const title = await registerPage.getTitle();
        expect(title).toBe('ParaBank | Register for Free Online Account Access');

    });


    test('successful registration', async ({ page }) => {
        await page.goto('https://parabank.parasoft.com/parabank/register.htm');
        const registerPage = new RegisterPage(page);
        await registerPage.fillRegistrationForm({
            firstName: 'John',
            lastName: 'Doe',
            address: '123 Main St',
            city: 'Anytown',
            state: 'CA',
            zipCode: '12345',
            phone: '555-1234',
            ssn: '123-45-6789',
            username: 'mrAjohndoe',
            password: 'password123'
        });
        await registerPage.register();
        const registrationMessage = await registerPage.isUserRegistered();
        expect(registrationMessage).toBe('Your account was created successfully. You are now logged in.');
    });
});