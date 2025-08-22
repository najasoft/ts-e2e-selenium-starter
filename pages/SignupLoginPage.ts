import { Browser } from '../lib/browser';
import { BasePage } from './BasePage';

/** SignupLoginPage handles the initial signup form (name + email) before full account details. */
export class SignupLoginPage extends BasePage {
    private readonly header = 'div.signup-form h2';
    private readonly nameInput = 'input[data-qa="signup-name"]';
    private readonly emailInput = 'input[data-qa="signup-email"]';
    private readonly signupBtn = 'button[data-qa="signup-button"]';

    constructor(browser: Browser) { super(browser); }

    async waitForNewUserSignup(): Promise<void> {
        await this.waitVisible(this.header);
    }

    async enterNameAndEmail(name: string, email: string): Promise<void> {
        await this.type(this.nameInput, name);
        await this.type(this.emailInput, email);
    }

    async submitSignup(): Promise<void> {
        await this.click(this.signupBtn);
    }
}
