// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = 
({
  testDir: './tests',
  timeout: 40 * 1000,
expect: {
  timeout: 50 * 1000
},
reporter: 'html',
use:{
  browserName: 'chromium',
headless: false,
screenshot: 'on',
trace: 'on',
}
  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

module .exports = config 