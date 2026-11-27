const { defineConfig } = require('@playwright/test');
const fs = require('fs');

const timestamp = new Date()
  .toISOString()
  .replace(/[:.]/g, '-');

const reportFolder = `reports/${timestamp}`;

module.exports = defineConfig({

  testDir: './tests',

  reporter: [
    [
      'html',
      {
        outputFolder: reportFolder,
        open: 'never'
      }
    ]
  ],

  use: {
    browserName: 'chromium',

    headless: false,

    viewport: null,

    launchOptions: {
      args: ['--start-maximized']
    },

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  }

});
