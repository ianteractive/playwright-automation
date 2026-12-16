import { test, expect } from '../../fixtures/test-fixtures.js';
import { users } from '../../data/users.js';

//Navigate to Login Page
test.describe('Login Test Suite', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigate();
    });

    // Login with Valid Credentials
    test('should login successfully with valid credentials', async ({ loginPage, page }) => {
    
        await loginPage.login(
            users.standard.username,
            users.standard.password
        );

        await expect(page).toHaveURL('/inventory.html');

    });

    test('should display error with invalid credentials', async ({ loginPage }) => {

        await loginPage.login(
            users.invalid.username,
            users.invalid.password
        );

        await expect(loginPage.errorMessage)
            .toContainText('Username and password do not match');
    });

    test('should display error when credentials are empty', async ({ loginPage }) => {

        await loginPage.login('', '');

        await expect(loginPage.errorMessage)
            .toHaveText('Epic sadface: Username is required');
    });

    test('should prevent locked out user from logging in', async ({ loginPage }) => {

        await loginPage.login(
            users.locked.username,
            users.locked.password
        );

        await expect(loginPage.errorMessage)
            .toContainText('Sorry, this user has been locked out');
    });

});








