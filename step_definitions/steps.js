const homepage = require('../pages/home.page');
const livepage = require('../pages/live.page');

let currentPage;

/* =========================
   Navigation
========================= */

Given('I open the homepage', () => {
  currentPage = homepage;
  homepage.openFast();
});

Given('I open the live page', () => {
  currentPage = livepage;
  livepage.openFast();
});

/* =========================
   Viewports
========================= */

When('I view the page as desktop', () => {
  currentPage.resizeDesktop();
});

When('I view the page as mobile', () => {
  currentPage.resizeMobile();
});

/* =========================
   Most Read Section
========================= */

Then('I should see the Most Read section', () => {
  homepage.seeMostReadSection();
});

Then('I should not see the Most Read section', () => {
  homepage.dontSeeMostReadSection();
});

Then('the Most Read section has {int} posts', async (expected) => {
  await homepage.checkMostReadCount(expected);
});

/* =========================
   Accessibility
========================= */

Then('the bypass accessibility link for Most Read works', async () => {
  await homepage.testBypassAccessibility();
});

/* =========================
   Live Page
========================= */

Then('I should see the video player', () => {
  livepage.seeVideoPlayer();
});

Then('I should see the switch player button', () => {
  livepage.seeSwitchPlayerButton();
});