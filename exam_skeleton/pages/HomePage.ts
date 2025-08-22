import { BrowserWrapper } from '../lib/Browser';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(browser: BrowserWrapper) {
    super(browser);
  }

  private loginLink = "a[href='/login']";

  async open(baseUrl: string) {
    await this.browser.goto(baseUrl);
  }

  async goToLogin() {
    await this.waitVisible(this.loginLink);
    await this.click(this.loginLink);
  }
}
