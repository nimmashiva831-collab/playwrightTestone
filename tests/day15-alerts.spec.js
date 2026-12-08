
const { test, expect } = require('@playwright/test');
const { AlertsPage } = require('../pages/AlertsPage');

test('Accept JavaScript alert using POM', async ({ page }) => {

    const alertsPage = new AlertsPage(page);

    await alertsPage.open();

    await alertsPage.acceptAlert();

    await expect(alertsPage.result)
        .toHaveText('You successfully clicked an alert');
});

test('Dismiss JavaScript confirm using POM', async ({ page }) => {

    const alertsPage = new AlertsPage(page);

    await alertsPage.open();

    await alertsPage.dismissConfirm();

    await expect(alertsPage.result)
        .toHaveText('You clicked: Cancel');
});
