
const { test, expect } = require('@playwright/test');

test('Verify product sorting', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    const sorting = page.locator('.product_sort_container');

    await sorting.selectOption('lohi');

    await expect(sorting).toHaveValue('lohi');

    const prices = await page.locator('.inventory_item_price')
        .allTextContents();

    const numericPrices = prices.map(price =>
        Number(price.replace('$', ''))
    );

    expect(numericPrices).toEqual(
        [...numericPrices].sort((a, b) => a - b)
    );

});

test('Handle JavaScript alert', async ({ page }) => {

    await page.goto('https://demoqa.com/alerts');

    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
    });

    await page.locator('#alertButton').click();

});

test('Verify iframe content', async ({ page }) => {

    await page.goto('https://demoqa.com/frames');

    const frame = page.frameLocator('#frame1');

    await expect(
        frame.locator('#sampleHeading')
    ).toHaveText('This is a sample page');

});

test('Handle new browser tab', async ({ page }) => {

    await page.goto('https://demoqa.com/browser-windows');

    const popupPromise = page.waitForEvent('popup');

    await page.locator('#tabButton').click();

    const newTab = await popupPromise;

    await expect(
        newTab.locator('#sampleHeading')
    ).toHaveText('This is a sample page');

});
