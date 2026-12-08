
const { test, expect } = require('@playwright/test');

test('Verify successful login', async ({ page }) => {

    // Step 1: Open application
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter username
    await page.getByPlaceholder('Username')
        .fill('standard_user');

    // Step 3: Enter password
    await page.getByPlaceholder('Password')
        .fill('secret_sauce');

    // Step 4: Click login
    await page.getByRole('button', { name: 'Login' })
        .click();

    // Step 5: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Step 6: Verify products heading
    await expect(
        page.getByText('Products', { exact: true })
    ).toBeVisible();

    console.log('Login test passed');

});
