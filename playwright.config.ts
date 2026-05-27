import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  fullyParallel: true,

  workers: process.env.PW_WORKERS
    ? Number(process.env.PW_WORKERS)
    : 1,

  retries: 1,

  reporter: 'html',

  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  use: {

    baseURL:
      'https://ecom-uat.sajiloworkspace.com',

    headless:
      process.env.PW_HEADLESS === '1',

    screenshot:
      'only-on-failure',

    video:
      'retain-on-failure',

    trace:
      'on-first-retry',

    ignoreHTTPSErrors:
      true,

    actionTimeout:
      30000,

    navigationTimeout:
      30000,

    viewport:
      null,

    launchOptions: {

      slowMo:
        500

    }

  },

  projects: [

    {

      name:
        'chromium',

      use: {

        ...devices['Desktop Chrome']

      }

    }

  ],

  outputDir:
    'test-results/'

});





























// import { defineConfig, devices } from '@playwright/test';

// export default defineConfig({

//    // TEST FOLDER
//   testDir: './tests',


//     // PARALLEL EXECUTION
//    fullyParallel: true,
//   workers: process.env.PW_WORKERS ? Number(process.env.PW_WORKERS) : undefined,


  
//   // RETRY FAILED TESTS
//   retries: 1,


  
//   // REPORTER
//   reporter: 'html',


  
//   // GLOBAL TEST TIMEOUT
//   timeout: 30000,


  
//   // EXPECT TIMEOUT
//   expect: {
//   timeout: 5000,
//   },


//     // COMMON SETTINGS
//   use: {

//     // BASE URL
//     baseURL:
//       'https://ecom-uat.sajiloworkspace.com',


//     // OPEN BROWSER VISIBLY locally; set PW_HEADLESS=1 for CI / agent runs
//     headless: process.env.PW_HEADLESS === "1",


//     // SCREENSHOT ON FAILURE

//     screenshot: 'only-on-failure',


//     // VIDEO ON FAILURE

//     video: 'retain-on-failure',


//     // TRACE ON FAILURE
//     trace: 'on-first-retry',
   


//     // IGNORE HTTPS ERRORS
//      ignoreHTTPSErrors: true,
   


//     // ACTION TIMEOUT

//     actionTimeout: 30 * 1000,


//     // NAVIGATION TIMEOUT

//     navigationTimeout: 30 * 1000,


//     // MAXIMIZE BROWSER

//     viewport: null,


//     // SLOW MOTION

//     launchOptions: {

//       slowMo: 500,

//     },

//   },


  
//   // BROWSERS
  

//   projects: [

//     {

//       name: 'chromium',

//       use: {

//         ...devices['Desktop Chrome'],

//       },

//     },

//   ],


  
//   // TEST RESULT FOLDER
  

//   outputDir: 'test-results/',

// });