import { test, expect } from "@playwright/test"
import CatalogPage from '../pages/CatalogPage'
import ProductPage from "../pages/ProductPage";

test.describe('Catalog Page', () => {
  let catalogPage;

  test.beforeEach(async ({ page }) => {
    catalogPage = new CatalogPage(page);
    await catalogPage.goto();
  });

  test('should display all products with their names, prices and images', async () => {
    // Verify product grid is visible
    await expect(catalogPage.productGrid).toBeVisible();

    // Verify expected number of products
    await expect(catalogPage.productCards).toHaveCount(12);

    // Verify each product card contains a name, price and image
    const products = await catalogPage.productCards.all();
    const firstProduct = catalogPage.productCards.nth(0);

    await expect(catalogPage.getProductName(firstProduct)).toHaveText(`"Don't Panic" Graphic Tee`);

    for (const product of products) {
      await expect(catalogPage.getProductName(product)).toHaveText(/\S+/);
      await expect(catalogPage.getProductPrice(product)).toBeVisible();
      await expect(catalogPage.getProductImage(product)).toBeVisible();
      await expect(catalogPage.getProductImage(product)).toHaveAttribute('alt', /\S+/);
    }
  });

  test('should navigate to the correct product page', async ({ page }) => {

    const firstProduct = catalogPage.productCards.nth(0);
    await catalogPage.clickProduct(firstProduct);
    const productPage = new ProductPage(page);
    await expect(page).toHaveURL(/\/products\/dont-panic/);
  });
});