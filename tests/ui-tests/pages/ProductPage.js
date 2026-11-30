export default class ProductPage {
    constructor(page) {
        this.page = page;

        // Product information
        this.productTitle = page.locator('.product__title h1');
        this.productPrice = page.locator('.price__regular .price-item--regular');
        this.productImage = page.locator('.product__media img');
        this.productInfo = page.locator('section[id^="ProductInfo-"]');
        this.variantSelector = this.productInfo.locator('variant-selects').first();

        // Product variants
        this.sizeOptions = page.locator('variant-selects input[name^="Size-"]');

        // Quantity
        this.quantityInput = page.locator('.quantity__input');
        this.increaseQuantityButton = page.locator('button[name="plus"]');
        this.decreaseQuantityButton = page.locator('button[name="minus"]');

        // Add to cart
        this.addToCartButton = page.locator('button[name="add"]');

        // Cart notification
        this.cartNotification = page.locator('#cart-notification');
        this.cartProductName = page.locator('.cart-notification-product__name');
        this.cartProductDetails = page.locator('#cart-notification-product .product-option');
        this.viewCartButton = page.locator('#cart-notification-button');
    }

    getSizeOption(size) {
        return this.variantSelector.locator(
            `input[name^="Size-"][value="${size}"]`
        );
    }

    async selectSize(size) {
        await this.getSizeOption(size)
            .locator('+ label')
            .click();
    }

    getColorOption(color) {
        return this.variantSelector.locator(
            `input[name^="Color-"][value="${color}"]`
        );
    }

    async selectColor(color) {
        await this.getColorOption(color)
            .locator('+ label')
            .click();
    }

    async increaseQuantity() {
        await this.increaseQuantityButton.click();
    }

    async decreaseQuantity() {
        await this.decreaseQuantityButton.click();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
}