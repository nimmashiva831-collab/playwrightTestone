
const { test, expect } = require('@playwright/test');

test('Verify product page and add product to cart', async ({ page }) => {

    // Step 1: Open application
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    // Step 3: Verify inventory page
    await expect(page).toHaveURL(/inventory.html/);

    // Step 4: Verify product count
    const products = page.locator('.inventory_item');

    await expect(products).toHaveCount(6);

    // Step 5: Find specific product
    const backpack = products.filter({
        hasText: 'Sauce Labs Backpack'
    });

    await expect(backpack).toBeVisible();

    // Step 6: Add product to cart
    await backpack.getByRole('button', {
        name: 'Add to cart'
    }).click();

    // Step 7: Verify button changes
    await expect(
        backpack.getByRole('button', { name: 'Remove' })
    ).toBeVisible();

    // Step 8: Verify cart count
    await expect(
        page.locator('.shopping_cart_badge')
    ).toHaveText('1');

    console.log('Product automation passed');

});
