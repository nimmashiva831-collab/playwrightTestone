
const { test, expect } = require('@playwright/test');
const { CheckboxPage } = require('../pages/CheckboxPage');

test('Handle checkboxes using POM', async ({ page }) => {

    const checkboxPage = new CheckboxPage(page);

    await checkboxPage.open();

    await checkboxPage.check(0);

    await expect(checkboxPage.checkboxes.nth(0))
        .toBeChecked();

    await checkboxPage.uncheck(1);

    await expect(checkboxPage.checkboxes.nth(1))
        .not.toBeChecked();

});
