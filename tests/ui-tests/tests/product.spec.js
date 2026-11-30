import { test, expect } from "@playwright/test"
import CatalogPage from "../pages/CatalogPage";
import ProductPage from "../pages/ProductPage";

test.describe('Product Page', () => {
    let catalogPage;
    let productPage;

    test.beforeEach(async ({ page }) => {
        catalogPage = new CatalogPage(page);
        await catalogPage.goto();

        const firstProduct = catalogPage.productCards.nth(0);
        await catalogPage.clickProduct(firstProduct);

        productPage = new ProductPage(page);
    });

    test('should display correct product information', async () => {
        await expect(productPage.productTitle).toHaveText(`"Don't Panic" Graphic Tee`);
        await expect(productPage.productPrice).toContainText('$27.99');
        await expect(productPage.productImage).toBeVisible();
    });

    test('should allow customers to select a different size', async () => {
        await productPage.selectSize('M');

        await expect(productPage.getSizeOption('M')).toBeChecked();
    });

    test('should allow customers to select a different color', async () => {
        await productPage.selectColor('Yellow');

        await expect(productPage.getColorOption('Yellow')).toBeChecked();
    });

    test('should allow customers to increase product quantity', async () => {
        await productPage.increaseQuantity();

        await expect(productPage.quantityInput).toHaveValue('2');
    });

    test('should allow customers to decrease product quantity', async () => {

        await productPage.increaseQuantity();

        await productPage.decreaseQuantity();

        await expect(productPage.quantityInput).toHaveValue('1');
    });

  test('should add the selected product variant to the cart', async () => {

    await productPage.selectSize('M');
    await productPage.selectColor('Yellow');

    await expect(productPage.getSizeOption('M')).toBeChecked();
    await expect(productPage.getColorOption('Yellow')).toBeChecked();

    // Add product to cart
    await productPage.addToCart();
    
    await expect(productPage.cartNotification).toBeVisible();

    await expect(productPage.cartProductName).toHaveText(`"Don't Panic" Graphic Tee`);

    // Verify the selected variants is in the cart
    await expect(productPage.cartProductDetails.nth(0)).toContainText('M');
    await expect(productPage.cartProductDetails.nth(1)).toContainText('Yellow');
});
});