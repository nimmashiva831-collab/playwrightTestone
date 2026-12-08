
class CheckboxPage {
    constructor(page) {
        this.page = page;
        this.checkboxes = page.locator(
            'input[type="checkbox"]'
        );
    }

    async open() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/checkboxes'
        );
    }

    async check(index) {
        await this.checkboxes.nth(index).check();
    }

    async uncheck(index) {
        await this.checkboxes.nth(index).uncheck();
    }
}

module.exports = { CheckboxPage };
