import { test, expect } from '@playwright/test';
import CatalogPage from '../pages/CatalogPage';
import ProductPage from '../pages/ProductPage';
import { product } from '../data/testData';

test.describe('Product Page', () => {
    let productPage;

    test.beforeEach(async ({ page }) => {
        const catalogPage = new CatalogPage(page);
        productPage = new ProductPage(page);

        await catalogPage.goto();
        await catalogPage.openProduct(catalogPage.productCards.first());
    });

    test('should display correct product information', async () => {
        await expect(productPage.title).toHaveText(product.name);
        await expect(productPage.price).toContainText(product.price);
        await expect(productPage.image).toBeVisible();
    });

    test('should allow customers to select a size', async () => {
        await productPage.selectSize(product.size);

        await expect(productPage.getSizeOption(product.size)).toBeChecked();
    });

    test('should allow customers to select a color', async () => {
        await productPage.selectColor(product.color);

        await expect(productPage.getColorOption(product.color)).toBeChecked();
    });

    test('should allow customers to increase product quantity', async () => {
        await productPage.increaseQuantity();

        await expect(productPage.quantity).toHaveValue('2');
    });

    test('should allow customers to decrease product quantity', async () => {
        await productPage.increaseQuantity();
        await expect(productPage.quantity).toHaveValue('2');

        await productPage.decreaseQuantity();
        await expect(productPage.quantity).toHaveValue('1');
    });

    test('should add the selected variant to the cart', async () => {
        await productPage.selectSize(product.size);
        await productPage.selectColor(product.color);

        await productPage.addToCart();

        // The notification should show the product and the chosen variants
        await expect(productPage.cartNotification).toBeVisible();
        await expect(productPage.notificationName).toHaveText(product.name);
        await expect(productPage.notificationVariants).toContainText([product.size, product.color]);
    });
});