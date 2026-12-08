const { test, expect } = require('@playwright/test');

test('My first Playwright test', async ({ page }) => {

    // Open website
    await page.goto('https://example.com');

    // Verify page title
    await expect(page).toHaveTitle(/Example Domain/);

    // Verify page content
    await expect(
        page.getByText(/This domain is for use in documentation examples/)
    ).toBeVisible();

    console.log('First Playwright test passed');

});