
const { test, expect } = require('@playwright/test');
const { WindowsPage } = require('../pages/WindowsPage');

test('Handle new tab using POM', async ({ page }) => {

    const windowsPage = new WindowsPage(page);

    await windowsPage.open();

    const popup = await windowsPage.openNewTab();

    await expect(popup.locator('h3'))
        .toHaveText('New Window');
});
