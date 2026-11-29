import { test, expect } from '@playwright/test';
import { getShopifyAccessToken } from '../../auth/api-auth';
import { getProducts } from '../../api-ops/products-api';

test('Shopify Admin API returns products', async ({ request }) => {

    // Authenticate with Shopify
    const accessToken = await getShopifyAccessToken(request);

    // Request products
    const response = await getProducts(request, accessToken);

    // Verify response
    expect(response.ok()).toBeTruthy();

    const responseData = await response.json();

    expect(responseData.errors).toBeUndefined();

    const products = responseData.data.products.edges;

    console.log('Products returned:', products);

    expect(products.length).toBeGreaterThan(0);
});