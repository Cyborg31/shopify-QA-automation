import { test, expect } from '@playwright/test';
import { getShopifyAccessToken } from '../../auth/api-auth.js';

test('Shopify Admin API returns products', async ({ request }) => {

    // Authenticate with Shopify
    const accessToken = await getShopifyAccessToken(request);

    // Request products
    const response = await request.post(
        `https://${process.env.SHOPIFY_SHOP}.myshopify.com/admin/api/2026-10/graphql.json`,
        {
            headers: {
                'X-Shopify-Access-Token': accessToken,
                'Content-Type': 'application/json',
            },

            data: {
                query: `
                    {
                        products(first: 3) {
                            edges {
                                node {
                                    id
                                    title
                                    handle
                                }
                            }
                        }
                    }
                `,
            },
        }
    );

    // Verify response
    expect(response.ok()).toBeTruthy();

    const responseData = await response.json();

    expect(responseData.errors).toBeUndefined();

    const products = responseData.data.products.edges;

    console.log('Products returned:', products);

    expect(products.length).toBeGreaterThan(0);
});