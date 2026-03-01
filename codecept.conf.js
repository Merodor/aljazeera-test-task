exports.config = {
  tests: "./*_test.js",
  output: "./output",

  helpers: {
    WebDriver: {
      url: 'https://www.aljazeera.com',
      browser: "chrome",
      restart: true,
      smartWait: 5000,
      windowSize: "1200x900",
      waitForAction: 500,
      pageLoadStrategy: "eager",
      waitForNavigation: false,
      timeouts: {
        pageLoad: 15000
      },
      capabilities: {
        browserName: "chrome",
        "goog:chromeOptions": {
        }
      }
    }
  },

  gherkin: {
    features: "./features/*.feature",
    steps: ["./step_definitions/steps.js"]
  },

  plugins: {
    retryFailedStep: { enabled: true },
    screenshotOnFail: { enabled: true },

    allure: {
      enabled: true,
      require: '@codeceptjs/allure-legacy',
      outputDir: 'output/allure-results',
      disableWebdriverStepsReporting: false,
      disableWebdriverScreenshotsReporting: false
    }
  },

  name: "codeceptjs-bdd-webdriver"
};