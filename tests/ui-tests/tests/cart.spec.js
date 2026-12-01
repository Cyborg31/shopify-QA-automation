import { test, expect } from '@playwright/test';
import CatalogPage from '../pages/CatalogPage';
import ProductPage from '../pages/ProductPage';
import CartPage from '../pages/CartPage';
import { product } from '../data/testData';

test.describe('Cart Page', () => {
    let cartPage;

    // Every test starts with one "Don't Panic" tee (size M, yellow) in the cart
    test.beforeEach(async ({ page }) => {
        const catalogPage = new CatalogPage(page);
        const productPage = new ProductPage(page);
        cartPage = new CartPage(page);

        await catalogPage.goto();
        await catalogPage.openProduct(catalogPage.productCards.first());

        await productPage.selectSize(product.size);
        await productPage.selectColor(product.color);
        await productPage.addToCart();

        // Wait for the notification so we know the item was added before opening the cart
        await expect(productPage.cartNotification).toBeVisible();
        await productPage.viewCartButton.click();
    });

    test('should display the correct product and variant details in cart', async () => {
        await expect(cartPage.title).toBeVisible();
        await expect(cartPage.items).toHaveCount(1);
        await expect(cartPage.itemName).toHaveText(product.name);
        await expect(cartPage.itemVariants).toContainText([product.size, product.color]);
        await expect(cartPage.quantity).toHaveValue('1');
    });

    test('should allow customers to increase product quantity', async () => {
        await cartPage.increaseQuantity();

        await expect(cartPage.quantity).toHaveValue('2');
    });

    test('should allow customers to decrease product quantity', async () => {
        await cartPage.increaseQuantity();
        await expect(cartPage.quantity).toHaveValue('2');

        await cartPage.decreaseQuantity();
        await expect(cartPage.quantity).toHaveValue('1');
    });

    test('should update total price when quantity changes', async () => {
        await expect(cartPage.itemTotal).toHaveText(product.price);

        await cartPage.increaseQuantity();

        await expect(cartPage.itemTotal).toHaveText(product.priceForTwo);
    });

    test('should allow customers to remove a product from the cart', async () => {
        await cartPage.removeItem();

        await expect(cartPage.emptyMessage).toBeVisible();
        await expect(cartPage.items).toHaveCount(0);
    });

    test('should keep cart items and quantity after page refresh', async ({ page }) => {
        await cartPage.increaseQuantity();

        // The cart saves the new quantity in the background. The total only changes
        // once it is saved, so wait for it before reloading (a reload would cancel the save).
        await expect(cartPage.itemTotal).toHaveText(product.priceForTwo);

        await page.reload();

        await expect(cartPage.items).toHaveCount(1);
        await expect(cartPage.itemName).toHaveText(product.name);
        await expect(cartPage.itemVariants).toContainText([product.size, product.color]);
        await expect(cartPage.quantity).toHaveValue('2');
    });

    test('should proceed to checkout', async ({ page }) => {
        await cartPage.proceedToCheckout();

        await expect(page).toHaveURL(/\/checkouts\//);
    });
});