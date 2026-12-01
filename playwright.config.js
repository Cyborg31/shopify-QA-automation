import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    workers: 1,

    retries: 2,

    fullyParallel: false,

    reporter: 'html',

    projects: [

        // API tests - independent of browser authentication
        {
            name: 'api',
            testDir: './tests/api-tests',
        },

        // Chrome authentication setup
        {
            name: 'chrome-setup',
            testDir: './auth',
            testMatch: /auth\.setup\.js/,
            use: {
                ...devices['Desktop Chrome'],
                channel: 'chrome',
                baseURL: process.env.SHOPIFY_STORE_URL,
            },
        },

        // Chrome UI tests
        {
            name: 'chrome',
            testDir: './tests/ui-tests',
            use: {
                ...devices['Desktop Chrome'],
                channel: 'chrome',
                baseURL: process.env.SHOPIFY_STORE_URL,
                storageState: 'playwright/.auth/shopify-chrome.json',
                trace: 'on-first-retry',
                screenshot: 'only-on-failure',
                video: 'on',
            },
            dependencies: ['chrome-setup'],
        },

        // Firefox authentication setup
        {
            name: 'firefox-setup',
            testDir: './auth',
            testMatch: /auth\.setup\.js/,
            use: {
                ...devices['Desktop Firefox'],
                baseURL: process.env.SHOPIFY_STORE_URL,
            },
        },

        // Firefox UI tests
        {
            name: 'firefox',
            testDir: './tests/ui-tests',
            use: {
                ...devices['Desktop Firefox'],
                baseURL: process.env.SHOPIFY_STORE_URL,
                storageState: 'playwright/.auth/shopify-firefox.json',
                trace: 'on-first-retry',
                screenshot: 'only-on-failure',
                video: 'on',
            },
            dependencies: ['firefox-setup'],
        },

        // WebKit authentication setup
        {
            name: 'webkit-setup',
            testDir: './auth',
            testMatch: /auth\.setup\.js/,
            use: {
                ...devices['Desktop Safari'],
                baseURL: process.env.SHOPIFY_STORE_URL,
            },
        },

        // WebKit UI tests
        {
            name: 'webkit',
            testDir: './tests/ui-tests',
            use: {
                ...devices['Desktop Safari'],
                baseURL: process.env.SHOPIFY_STORE_URL,
                storageState: 'playwright/.auth/shopify-webkit.json',
                trace: 'on-first-retry',
                screenshot: 'only-on-failure',
                video: 'on',
            },
            dependencies: ['webkit-setup'],
        },
    ],
});