import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  workers: 2,

  fullyParallel: true,

  reporter: 'html',

  projects: [

    // Runs first and creates the authenticated browser state
    {
      name: 'setup',
      testDir: './auth',
      testMatch: /auth\.setup\.js/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.SHOPIFY_STORE_URL,
      },
    },

    // Our actual tests
    {
      name: 'chromium',
      testDir: './tests',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.SHOPIFY_STORE_URL,

        storageState: 'playwright/.auth/shopify.json',

        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },

      dependencies: ['setup'],
    },
  ],
});