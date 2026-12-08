const { test, expect } = require('@playwright/test');

test('Handle checkboxes', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    const checkboxes = page.locator('input[type="checkbox"]');

    await checkboxes.nth(0).check();

    await expect(checkboxes.nth(0)).toBeChecked();

    await checkboxes.nth(1).uncheck();

    await expect(checkboxes.nth(1)).not.toBeChecked();

});