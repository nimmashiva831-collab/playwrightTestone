const { test, expect } = require('@playwright/test');


test('Verify invalid login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
        .fill('wrong_user');

    await page.getByPlaceholder('Password')
        .fill('wrong_password');

    await page.getByRole('button', { name: 'Login' })
        .click();

    await expect(
        page.locator('[data-test="error"]')
    ).toBeVisible();

    await expect(
        page.locator('[data-test="error"]')
    ).toContainText('Username and password do not match');

});

