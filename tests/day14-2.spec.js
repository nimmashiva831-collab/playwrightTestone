const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Verify invalid login using POM', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('wrong_user', 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();

    await expect(loginPage.errorMessage)
        .toContainText('Username and password do not match');

});