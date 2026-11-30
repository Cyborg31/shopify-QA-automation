import { test, expect } from '@playwright/test';
import CatalogPage from '../pages/CatalogPage';
import ProductPage from '../pages/ProductPage';
import CartPage from '../pages/CartPage';

test.describe('Cart Page', () => {
    let catalogPage;
    let productPage;
    let cartPage;

    test.beforeEach(async ({ page }) => {
        // Navigate to catalog
        catalogPage = new CatalogPage(page);
        await catalogPage.goto();

        // Open first product
        const firstProduct = catalogPage.productCards.nth(0);
        await catalogPage.clickProduct(firstProduct);

        // Select product variants
        productPage = new ProductPage(page);
        await productPage.selectSize('M');
        await productPage.selectColor('Yellow');

        // Add product to cart
        await productPage.addToCart();

        // Wait for cart notification to confirm the product was added
        await expect(productPage.cartNotification).toBeVisible();

        // Navigate to cart
        await productPage.viewCartButton.click();

        // Initialize cart page
        cartPage = new CartPage(page);
    });

    test('should display the correct product and variant details in cart', async () => {

        await expect(cartPage.cartTitle).toHaveText('Your cart');

        await expect(cartPage.cartItems).toHaveCount(1);

        await expect(cartPage.cartItemName)
            .toHaveText(`"Don't Panic" Graphic Tee`);

        await expect(cartPage.cartVariantDetails.nth(0))
            .toContainText('M');

        await expect(cartPage.cartVariantDetails.nth(1))
            .toContainText('Yellow');

        await expect(cartPage.quantityInput)
            .toHaveValue('1');
    });

    test('should allow customers to increase product quantity', async () => {

        await cartPage.increaseQuantity();

        await expect(cartPage.quantityInput)
            .toHaveValue('2');
    });

    test('should allow customers to decrease product quantity', async () => {

        // Increase quantity to 2
        await cartPage.increaseQuantity();

        await expect(cartPage.quantityInput).toHaveValue('2');

        // Decrease quantity back to 1
        await cartPage.decreaseQuantity();

        await expect(cartPage.quantityInput).toHaveValue('1');
    });

    test('should update total price when quantity changes', async () => {

        // Initial total
        await expect(cartPage.itemTotal).toHaveText('$27.99');

        // Increase quantity to 2
        await cartPage.increaseQuantity();

        // Verify updated total
        await expect(cartPage.itemTotal).toHaveText('$55.98');
    });

    test('should allow customers to remove a product from the cart', async () => {

        await cartPage.removeItem();

        await expect(cartPage.emptyCartMessage)
            .toBeVisible();

        await expect(cartPage.cartItems)
            .toHaveCount(0);
    });

    test('should retain cart items after page refresh', async ({ page }) => {

        // Verify cart contains the product before refresh
        await expect(cartPage.cartItems).toHaveCount(1);

        await expect(cartPage.cartItemName)
            .toHaveText(`"Don't Panic" Graphic Tee`);

        // Refresh cart page
        await page.reload();

        // Verify cart still contains the product
        await expect(cartPage.cartItems).toHaveCount(1);

        await expect(cartPage.cartItemName)
            .toHaveText(`"Don't Panic" Graphic Tee`);

        await expect(cartPage.cartVariantDetails.nth(0))
            .toContainText('M');

        await expect(cartPage.cartVariantDetails.nth(1))
            .toContainText('Yellow');

        await expect(cartPage.quantityInput)
            .toHaveValue('1');
    });

});