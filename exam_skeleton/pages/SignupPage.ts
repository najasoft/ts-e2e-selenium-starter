import { BrowserWrapper } from '../lib/Browser';
import { BasePage } from './BasePage';

export class SignupPage extends BasePage {
    constructor(browser: BrowserWrapper) {
        super(browser);
    }
    // Locators
    private signupFormHeader = '.signup-form h2';
    private nameInput = "input[data-qa='signup-name']";
    private emailInput = "input[data-qa='signup-email']";
    private signupButton = "button[data-qa='signup-button']";

    async waitHeader() { return this.waitVisible(this.signupFormHeader); }
    async enterName(name: string) { await this.type(this.nameInput, name); }
    async enterEmail(email: string) { await this.type(this.emailInput, email); }
    async submit() { await this.click(this.signupButton); }
}
