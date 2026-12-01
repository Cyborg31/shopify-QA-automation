export default class ProductPage {
    constructor(page) {
        this.page = page;

        // Product information
        this.title = page.getByRole('heading', { level: 1 });
        this.price = page.locator('.price__regular .price-item--regular');
        this.image = page.locator('.product__media img').first();

        // The page has more than one variant-selects element, so use the one in the product info section
        this.variants = page.locator('section[id^="ProductInfo-"] variant-selects').first();

        // Quantity
        this.quantity = page.getByRole('spinbutton');
        this.plusButton = page.getByRole('button', { name: /increase quantity/i });
        this.minusButton = page.getByRole('button', { name: /decrease quantity/i });

        // Add to cart
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });

        // Cart notification (the popup that appears after adding to cart)
        this.cartNotification = page.locator('#cart-notification');
        this.notificationName = page.locator('.cart-notification-product__name');
        this.notificationVariants = page.locator('#cart-notification-product .product-option');
        this.viewCartButton = page.locator('#cart-notification-button');
    }

    // Size and color are radio buttons, found by their value attribute
    getSizeOption(size) {
        return this.variants.locator(`input[name^="Size-"][value="${size}"]`);
    }

    getColorOption(color) {
        return this.variants.locator(`input[name^="Color-"][value="${color}"]`);
    }

    // The radio inputs are visually hidden, so we click the label right after each one ('+ label')
    async selectSize(size) {
        await this.getSizeOption(size).locator('+ label').click();
    }

    async selectColor(color) {
        await this.getColorOption(color).locator('+ label').click();
    }

    async increaseQuantity() {
        await this.plusButton.click();
    }

    async decreaseQuantity() {
        await this.minusButton.click();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
}