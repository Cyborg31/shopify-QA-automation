import { test, expect } from '@playwright/test';

test('authenticate with Shopify storefront', async ({ page }) => {
    await page.goto('/');

    const passwordField = page.locator('input[name="password"]');

    await expect(passwordField).toBeVisible();

    await passwordField.fill(process.env.SHOPIFY_STOREFRONT_PASSWORD);

    await page.locator('button[type="submit"]').click();

    // Confirm the password page has disappeared
    await expect(passwordField).toHaveCount(0);

    // Determine the browser from the project name
    const projectName = test.info().project.name;

    const browserName = projectName.replace('-setup', '');

    // Save a separate authenticated session for each browser
    const storageStatePath = `playwright/.auth/shopify-${browserName}.json`;

    await page.context().storageState({
        path: storageStatePath,
    });
});