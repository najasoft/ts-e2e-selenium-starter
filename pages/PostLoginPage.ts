import { Browser } from '../lib/browser';
import { BasePage } from './BasePage';
import { By } from 'selenium-webdriver';

/** PostLoginPage covers interactions after a user is logged in (header status + delete account). */
export class PostLoginPage extends BasePage {
    // Prefer CSS selectors; keep XPath only as fallback where text content is required.
    private readonly loggedInIndicatorCss = 'li:has(a[href="/profile"], span, b)';
    private readonly loggedInXpath = "//li[contains(.,'Logged in as')]"; // fallback
    private readonly deleteCss = 'a[href="/delete_account"]';
    private readonly deleteXpath = "//a[contains(text(),'Delete Account') or contains(text(),'Delete')][1]"; // fallback
    private readonly accountDeletedHeader = 'h2[data-qa="account-deleted"] b, #form h2 b';
    private readonly continueBtn = 'a[data-qa="continue-button"]';

    constructor(browser: Browser) { super(browser); }

    async waitLoggedInIndicator(): Promise<void> {
        try {
            await this.waitVisible(this.loggedInIndicatorCss);
        } catch {
            await this.waitXpath(this.loggedInXpath);
        }
    }

    async deleteAccount(): Promise<void> {
        try {
            await this.click(this.deleteCss);
        } catch {
            const el = await this.browser.driver.findElement(By.xpath(this.deleteXpath));
            await el.click();
        }
    }

    async waitAccountDeleted(): Promise<void> {
        await this.waitVisible(this.accountDeletedHeader);
    }

    async clickContinue(): Promise<void> {
        await this.click(this.continueBtn);
    }

    async getLoggedInIndicatorText(): Promise<string> {
        try {
            return await this.getText(this.loggedInIndicatorCss);
        } catch {
            const el = await this.waitXpath(this.loggedInXpath);
            return el.getText();
        }
    }

    async getAccountDeletedHeaderText(): Promise<string> {
        return this.getText(this.accountDeletedHeader);
    }
}
