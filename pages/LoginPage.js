
class LoginPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {
            name: 'Login'
        });
        this.errorMessage = page.locator('[data-test="error"]');
    }

    // Open application
    async open() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    // Enter username
    async enterUsername(username) {
        await this.usernameInput.fill(username);
    }

    // Enter password
    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    // Click login
    async clickLogin() {
        await this.loginButton.click();
    }

    // Complete login workflow
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = { LoginPage };
