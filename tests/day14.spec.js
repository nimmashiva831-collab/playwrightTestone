
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

test('Verify login and add product to cart using POM', async ({ page }) => {

    // Create page objects
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Step 1: Open application
    await loginPage.open();

    // Step 2: Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Step 4: Verify products
    await expect(inventoryPage.products).toHaveCount(6);

    // Step 5: Add backpack to cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Step 6: Verify cart count
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Step 7: Open cart
    await inventoryPage.openCart();

    // Step 8: Verify product in cart
    await expect(page.getByText('Sauce Labs Backpack', {
        exact: true
    })).toBeVisible();

});
