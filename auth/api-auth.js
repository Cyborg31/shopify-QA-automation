import 'dotenv/config';

export async function getShopifyAccessToken(request) {

    const response = await request.post(
        `https://${process.env.SHOPIFY_SHOP}.myshopify.com/admin/oauth/access_token`,
        {
            form: {
                client_id: process.env.SHOPIFY_CLIENT_ID,
                client_secret: process.env.SHOPIFY_CLIENT_SECRET,
                grant_type: 'client_credentials',
            },
        }
    );

    if (!response.ok()) {
        throw new Error(
            `Shopify authentication failed: ${response.status()} ${await response.text()}`
        );
    }

    const data = await response.json();

    return data.access_token;
}