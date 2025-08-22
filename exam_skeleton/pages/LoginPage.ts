import { BrowserWrapper } from '../lib/Browser';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(browser: BrowserWrapper) {
    super(browser);
  }

  private loginFormHeader = '.login-form h2';
  private emailInput = "input[data-qa='login-email']";
  private passwordInput = "input[data-qa='login-password']";
  private loginButton = "button[data-qa='login-button']";
  private loggedInIndicator = "li a[href='/logout']"; // keep it simple & compatible

  async waitHeader() {
    return this.waitVisible(this.loginFormHeader);
  }

  async login(email: string, password: string) {
    await this.type(this.emailInput, email);
    await this.type(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}
