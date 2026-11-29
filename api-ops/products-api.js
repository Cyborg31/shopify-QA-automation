export async function getProducts(request, accessToken) {

    const requestHeaders = {
        'X-Shopify-Access-Token': accessToken,
        'Content-Type': 'application/json',
    }

    const requestData = {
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
    }

    const response = await request.post(
        `https://${process.env.SHOPIFY_SHOP}.myshopify.com/admin/api/2026-10/graphql.json`,
        {
            headers: requestHeaders,
            data: requestData
        }
    );

    return response;
}