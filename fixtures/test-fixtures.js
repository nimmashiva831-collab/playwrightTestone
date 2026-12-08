
const base = require('@playwright/test');
const { DropdownPage } = require('../pages/DropdownPage');

exports.test = base.test.extend({

    dropdownPage: async ({ page }, use) => {

        const dropdownPage = new DropdownPage(page);

        await use(dropdownPage);

    }

});

exports.expect = base.expect;
