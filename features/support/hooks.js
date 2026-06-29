const { Before, After, } = require('@cucumber/cucumber')
const { chromium } = require('@playwright/test')
const { POManager } = require('../../pageobjects/POManagar');
const { AfterStep, BeforeStep } = require('@cucumber/cucumber');
const path = require('node:path');


Before(async function () {
    const browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext();
    this.page = await context.newPage();
    const poManager = new POManager(this.page);
    this.poManager = poManager;
    this.browser = browser;
});

After(async function () {
    if (this.browser) {
        await this.browser.close();
    }
    console.log('completed');
});




BeforeStep({ tags: "@foo" }, function () {
    // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep(async function ({ result }) {
    // This hook will be executed after all steps, and take a screenshot on step failure
    if (result.status === 'FAILED') {
        await this.page.screenshot({ path: 'Screenshothooks.png' });
    }
});