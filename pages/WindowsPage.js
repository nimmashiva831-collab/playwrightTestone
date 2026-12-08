
class WindowsPage {
    constructor(page) {
        this.page = page;
        this.clickHere = page.getByText('Click Here');
    }

    async open() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/windows'
        );
    }

    async openNewTab() {
        const popupPromise = this.page.waitForEvent('popup');

        await this.clickHere.click();

        return await popupPromise;
    }
}

module.exports = { WindowsPage };
