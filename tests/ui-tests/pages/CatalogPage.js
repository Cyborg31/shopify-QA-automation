export default class CatalogPage {
    constructor(page) {
        this.page = page;
        this.productGrid = page.locator('#product-grid');
        this.productCards = this.productGrid.locator(':scope > li.grid__item');
    }

    async goto() {
        await this.page.goto('/collections/all');
    }

    getProductName(card) {
        return card
            .locator('.card__content .card__information .card__heading a')
            .last();
    }

    getProductPrice(card) {
        return card.locator('.price__regular .price-item--regular');
    }

    getProductImage(card) {
        return card.locator('.card__media img');
    }

    async openProduct(card) {
        await this.getProductName(card).click();
    }
}