export default class CartPage {
    constructor(page) {
        this.page = page;

        // Page content
        this.title = page.getByRole('heading', { name: 'Your cart' });
        this.emptyMessage = page.getByText(/your cart is empty/i);

        // Cart items
        this.items = page.locator('.cart-item');
        this.itemName = this.items.locator('.cart-item__name');
        this.itemVariants = this.items.locator('.cart-item__details dl .product-option');

        // The theme shows the total twice (mobile and desktop); '.small-hide' is the desktop one
        this.itemTotal = this.items.locator('.cart-item__totals.small-hide .price--end');

        // Quantity
        this.quantity = this.items.getByRole('spinbutton');
        this.plusButton = this.items.getByRole('button', { name: /increase quantity/i });
        this.minusButton = this.items.getByRole('button', { name: /decrease quantity/i });

        // Remove and checkout
        this.removeButton = this.items.getByRole('link', { name: /remove/i });
        this.checkoutButton = page.locator('#checkout');
    }

    async increaseQuantity() {
        await this.plusButton.click();
    }

    async decreaseQuantity() {
        await this.minusButton.click();
    }

    async removeItem() {
        await this.removeButton.click();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}