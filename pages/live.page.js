const BasePage = require('./base.page');
const { I } = inject();

class LivePage extends BasePage {
  url = 'https://www.aljazeera.com/live';
  locators = {
    videoIframe: '.aj-video-player iframe',
    switchButton: '#liveStreamPlayerHelpButton'
  }

  seeVideoPlayer() {
    I.waitForVisible(this.locators.videoIframe);
  }

  seeSwitchPlayerButton() {
    I.waitForVisible(this.locators.switchButton);
  }
}

module.exports = new LivePage();