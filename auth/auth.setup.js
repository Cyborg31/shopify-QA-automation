import { test, expect } from '@playwright/test';

test('authenticate with Shopify storefront', async ({ page }) => {
    await page.goto('/');

    const passwordField = page.locator('input[name="password"]');

    await expect(passwordField).toBeVisible();

    await passwordField.fill(process.env.SHOPIFY_STOREFRONT_PASSWORD);

    await page.locator('button[type="submit"]').click();

    // Confirm the password page has disappeared
    await expect(passwordField).toHaveCount(0);

    // Save authenticated browser session
    await page.context().storageState({
        path: 'playwright/.auth/shopify.json',
    });
});