const { I } = inject();
const { retryTo } = require('codeceptjs/effects');

module.exports = class BasePage {
  url = '/';

  async openFast() {
    await I.executeScript((targetUrl) => {
      window.location.href = targetUrl;
    }, this.url);
    I.waitForElement('body', 10);
  }

  async open() {
    I.amOnPage(this.url);
  }

  resizeDesktop() {
    I.resizeWindow(1200, 900);
  }

  resizeMobile() {
    I.resizeWindow(375, 812);
  }
};