class AlertsPage {
  constructor(page) {
    this.page = page;
    this.alertButton = page.getByRole('button', { name: 'Click for JS Alert' });
    this.confirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
    this.result = page.locator('#result');
  }

  async open() {
    await this.page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  }

  async acceptAlert() {
    this.page.once('dialog', async dialog => await dialog.accept());
    await this.alertButton.click();
  }

  async dismissConfirm() {
    this.page.once('dialog', async dialog => await dialog.dismiss());
    await this.confirmButton.click();
  }
}

module.exports = { AlertsPage };