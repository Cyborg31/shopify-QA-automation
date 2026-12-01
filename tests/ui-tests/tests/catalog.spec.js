import { test, expect } from '@playwright/test';
import CatalogPage from '../pages/CatalogPage';
import { product, catalog } from '../data/testData';

test.describe('Catalog Page', () => {
    let catalogPage;

    test.beforeEach(async ({ page }) => {
        catalogPage = new CatalogPage(page);
        await catalogPage.goto();
    });

    test('should display all products with their names, prices and images', async () => {
        await expect(catalogPage.productGrid).toBeVisible();
        await expect(catalogPage.productCards).toHaveCount(catalog.productCount);

        const firstCard = catalogPage.productCards.first();
        await expect(catalogPage.getProductName(firstCard)).toHaveText(product.name);

        // check Every card for a name, a price and an image with alt text
        for (const card of await catalogPage.productCards.all()) {
            await expect(catalogPage.getProductName(card)).toHaveText(/\S+/);
            await expect(catalogPage.getProductPrice(card)).toBeVisible();
            await expect(catalogPage.getProductImage(card)).toBeVisible();
            await expect(catalogPage.getProductImage(card)).toHaveAttribute('alt', /\S+/);
        }
    });

    test('should navigate to the correct product page', async ({ page }) => {
        await catalogPage.openProduct(catalogPage.productCards.first());

        await expect(page).toHaveURL(product.urlPattern);
    });
});