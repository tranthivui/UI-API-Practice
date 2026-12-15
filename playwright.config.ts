import { defineConfig, devices } from '@playwright/test';
import { CONDUIT_ENV, ENV, INTERNET_ENV, TOOLSHOP_ENV } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 1 : 0,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: process.env.CI
  ?[
     ["list"],
      ["html", { open: "never" }],
      ["github"]
  ] : "html",
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    baseURL: ENV.baseUrl,
    trace: 'on-first-retry',
    screenshot: "only-on-failure",
    video: "retain-on-failure"
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: [/conduit\//, /internet\//, /toolshop\//]
    },

    {
      name: 'conduit',
      testMatch: /conduit\/.*\.spec\.ts/,
      use: { ...devices["Desktop Chrome"], baseURL: CONDUIT_ENV.url },
    },

    {
      name: 'internet',
      testMatch: /internet\/.*\.spec\.ts/,
      use: { ...devices["Desktop Chrome"], baseURL: INTERNET_ENV.url },
    },

    {
      name: 'toolshop',
      testMatch: /toolshop\/.*\.spec\.ts/,
      use: { ...devices["Desktop Chrome"], baseURL: TOOLSHOP_ENV.url },
    }
  ],
});
