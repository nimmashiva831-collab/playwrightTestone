
const { test, expect } = require('@playwright/test');
const { DropdownPage } = require('../pages/DropdownPage');

test.describe('Dropdown tests using POM and hooks', () => {

    let dropdownPage;

    test.beforeEach(async ({ page }) => {
        dropdownPage = new DropdownPage(page);
        await dropdownPage.open();
    });

    test('Select option 1', async ({ page }) => {

        await dropdownPage.selectOption('1');

        await expect(dropdownPage.dropdown).toHaveValue('1');

    });

    test('Select option 2', async ({ page }) => {

        await dropdownPage.selectOption('2');

        await expect(dropdownPage.dropdown).toHaveValue('2');

    });

});
