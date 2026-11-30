export default class CartPage {
    constructor(page) {
        this.page = page;

        // Cart information
        this.cartTitle = page.locator('.title-wrapper-with-link h1');
        this.emptyCartMessage = page.locator('.cart__empty-text');

        // Cart items
        this.cartItems = page.locator('.cart-item');
        this.cartItemName = this.cartItems.locator('.cart-item__name');
        this.cartItemDetails = this.cartItems.locator('.cart-item__details');

        // Product variants
        this.cartVariantDetails = this.cartItemDetails.locator('dl .product-option');

        // Quantity
        this.quantityInput = this.cartItems.locator('.quantity__input');
        this.increaseQuantityButton = this.cartItems.locator('button[name="plus"]');
        this.decreaseQuantityButton = this.cartItems.locator('button[name="minus"]');

        // Remove product
        this.removeButton = this.cartItems.locator('cart-remove-button a');

        // Product pricing
        this.productPrice = this.cartItemDetails.locator(':scope > .product-option');
        this.itemTotal = this.cartItems.locator('.cart-item__totals.small-hide .price--end');
    }

    async increaseQuantity() {
        await this.increaseQuantityButton.click();
    }

    async decreaseQuantity() {
        await this.decreaseQuantityButton.click();
    }

    async removeItem() {
        await this.removeButton.click();
    }
}