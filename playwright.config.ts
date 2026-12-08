import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  
  testDir: './tests',

  timeout : 90000, // to overide auto wating default time for the script

  fullyParallel : false,

  workers: 2,

  // grep: /@hello/,
  // retries: 2,

  // reporter: [
  //   ['html', {outputFolder: 'playwright-report'}],
  //   ['allure-playwright']
  // ],

  reporter : 'html',

  use: {
    //baseURL: "https://www.edsolearn.com/",
    trace: 'on-first-retry',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },


  ],

});
