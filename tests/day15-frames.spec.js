
const { test, expect } = require('@playwright/test');
const { FramesPage } = require('../pages/FramesPage');

test('Handle iframe using POM', async ({ page }) => {

    const framesPage = new FramesPage(page);

    await framesPage.open();

    await framesPage.enterText('Learning Playwright POM');

    await expect(framesPage.editor).toHaveText('Learning Playwright POM');
});
