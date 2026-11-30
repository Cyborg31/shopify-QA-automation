export default class CatalogPage {
    constructor(page) {
        this.page = page;

        // Page elements
        this.productGrid = page.locator('#product-grid');
        this.productCards = this.productGrid.locator(':scope > li.grid__item');
    }

    // Navigate to catalog
    async goto() {
        await this.page.goto('/collections/all');
    }

    // Get product name within a specific product card
    getProductName(productCard) {
        return productCard
            .locator('.card__content .card__information .card__heading a')
            .last();
    }

    // Get product price within a specific product card
    getProductPrice(productCard) {
        return productCard.locator(
            '.price__regular .price-item--regular'
        );
    }

    // Get product image within a specific product card
    getProductImage(productCard) {
        return productCard.locator('.card__media img');
    }

    //click the productCard
    async clickProduct(productCard) {
    await this.getProductName(productCard).click();
}
}