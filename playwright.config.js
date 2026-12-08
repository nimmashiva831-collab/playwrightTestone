
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    fullyParallel: true,

    retries: 0,

    reporter: 'html',

    use: {
        baseURL: 'https://the-internet.herokuapp.com',
        browserName: 'chromium',
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'on-first-retry'
    },

    
use: {
    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
}

});
