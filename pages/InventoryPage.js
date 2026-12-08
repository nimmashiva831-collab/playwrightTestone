
class InventoryPage {

    constructor(page) {
        this.page = page;

        this.products = page.locator('.inventory_item');

        this.cartBadge = page.locator('.shopping_cart_badge');

        this.cartLink = page.locator('.shopping_cart_link');
    }

    // Find a product and add it to cart
    async addProductToCart(productName) {

        const product = this.products.filter({
            hasText: productName
        });

        await product.getByRole('button', {
            name: 'Add to cart'
        }).click();
    }

    // Open shopping cart
    async openCart() {
        await this.cartLink.click();
    }
}

module.exports = { InventoryPage };
