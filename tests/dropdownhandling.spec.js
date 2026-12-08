const { test, expect } = require('@playwright/test');

test('Select dropdown options', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const dropdown = page.locator('#dropdown');

    await dropdown.selectOption('1');

    await expect(dropdown).toHaveValue('1');

    await dropdown.selectOption('2');

    await expect(dropdown).toHaveValue('2');

});