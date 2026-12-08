const { test, expect } = require('@playwright/test');

test('Handle iframe', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/iframe');

    const frame = page.frameLocator('#mce_0_ifr');

    const editor = frame.locator('#tinymce');

    await editor.clear();

    await editor.fill('Learning Playwright frames later will be the AI Testing engineer');

    await expect(editor)
        .toHaveText('Learning Playwright frames later will be the AI Testing engineer');

});