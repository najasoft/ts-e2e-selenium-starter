import { Browser } from '../lib/browser';
import { BasePage } from './BasePage';

/** HomePage represents the landing page of AutomationExercise. */
export class HomePage extends BasePage {
    private readonly signupLoginLink = 'a[href="/login"]';
    private readonly bodyRoot = 'body';

    constructor(browser: Browser) { super(browser); }

    async goTo(baseUrl: string): Promise<void> {
        await this.browser.navigate(baseUrl);
        await this.waitVisible(this.bodyRoot);
    }

    async clickSignupLogin(): Promise<void> {
        await this.click(this.signupLoginLink);
    }
}
