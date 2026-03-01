const { I } = inject();
const { retryTo } = require('codeceptjs/effects');

module.exports = class BasePage {
  url = '/';

  async openFast() {
    // 1. Tell the browser to change the URL via JS
    // This returns control to your test almost instantly
    await I.executeScript((targetUrl) => {
      window.location.href = targetUrl;
    }, this.url);

    // 2. Wait for the 'body' or a specific element to exist 
    // (SmartWait will handle this safely)
    I.waitForElement('body', 10);
    
    // 3. Optional: Kill any background "zombie" loaders after 3 seconds
    // This ensures the 'infinity' spinner doesn't block later clicks
    setTimeout(async () => {
      await I.executeScript(() => window.stop());
    }, 3000);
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