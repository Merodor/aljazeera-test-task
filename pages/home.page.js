const BasePage = require('./base.page');
const { I } = inject();

class HomePage extends BasePage {

  url = 'https://www.aljazeera.com/';

  locators = {
    mostReadHeader: { id: 'trending-articles-heading' },
    mostReadItems: '.trending-articles__list > li',
    skipLink: 'a[href="#most-read-container"]',
    mostReadContainer: '#most-read-container',
    headerMenu: 'header.header-menu.site-header.container__inner'
  };

  /* =========================
     Most Read Section
  ========================= */

  seeMostReadSection() {
    I.waitForVisible(this.locators.mostReadHeader);
  }

  dontSeeMostReadSection() {
    I.dontSeeElement(this.locators.mostReadHeader);
  }

  async checkMostReadCount(expected) {
    I.waitForVisible(this.locators.mostReadItems);

    const count = await I.grabNumberOfVisibleElements(
      this.locators.mostReadItems
    );

    if (count !== expected) {
      throw new Error(
        `Expected ${expected} posts in Most Read section, but found ${count}`
      );
    }
  }

  /* =========================
     Accessibility
  ========================= */

  async testBypassAccessibility() {

    // Focus header
    I.executeScript((selector) => {
      const el = document.querySelector(selector);
      if (el) el.focus();
    }, this.locators.headerMenu);

    // Simulate Tab manually
    I.executeScript(() => {
      const focusable = Array.from(
        document.querySelectorAll(
          'a, button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
        )
      ).filter(el => !el.disabled && el.offsetParent !== null);

      const index = focusable.indexOf(document.activeElement);
      const next = focusable[index + 1] || focusable[0];
      next?.focus();
    });

    I.waitForVisible(this.locators.skipLink);
    I.click(this.locators.skipLink);

    I.seeInCurrentUrl('#most-read-container');
    I.waitForVisible(this.locators.mostReadContainer);
  }
}

module.exports = new HomePage();