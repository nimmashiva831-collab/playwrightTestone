
const { test, expect } = require('../fixtures/test-fixtures');

test('Select dropdown using custom fixture', async ({ dropdownPage }) => {

    await dropdownPage.open();

    await dropdownPage.selectOption('1');

    await expect(dropdownPage.dropdown).toHaveValue('1');

});
