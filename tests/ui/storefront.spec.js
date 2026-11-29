import { test, expect } from '@playwright/test';

test('Shopify storefront loads successfully', async ({ page }) => {

    await page.goto('/');

    await expect(page.locator('body')).toBeVisible();

    await expect(page.locator('h1.header__heading')).toHaveText('TrendyTee');

});