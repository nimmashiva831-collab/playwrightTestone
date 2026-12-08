
class FramesPage {
    constructor(page) {
        this.page = page;
        this.editor = page.frameLocator('#mce_0_ifr')
            .locator('#tinymce');
    }

    async open() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/iframe'
        );
    }

    async enterText(text) {
        await this.editor.clear();
        await this.editor.fill(text);
    }
}

module.exports = { FramesPage };
