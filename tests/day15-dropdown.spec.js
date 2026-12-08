
const { test, expect } = require('@playwright/test');
const { DropdownPage } = require('../pages/DropdownPage');

test('Select dropdown options using POM', async ({ page }) => {

    const dropdownPage = new DropdownPage(page);

    await dropdownPage.open();

    await dropdownPage.selectOption('1');

    await expect(dropdownPage.dropdown).toHaveValue('1');

    await dropdownPage.selectOption('2');

    await expect(dropdownPage.dropdown).toHaveValue('2');

});
