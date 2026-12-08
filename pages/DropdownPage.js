
const { BasePage } = require('./BasePage');

class DropdownPage extends BasePage {

    constructor(page) {
        super(page);

        this.dropdown = page.locator('#dropdown');
    }

    async open() {
        await this.navigate('/dropdown');
    }

    async selectOption(value) {
        await this.dropdown.selectOption(value);
    }

}

module.exports = { DropdownPage };
