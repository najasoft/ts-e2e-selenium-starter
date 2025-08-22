import { Browser } from '../lib/browser';
import { By, until, WebElement } from 'selenium-webdriver';

/**
 * BasePage provides common low-level helper methods for all page objects.
 * Guideline: Prefer stable CSS (id, data-*) over XPath. Use XPath only when
 * CSS cannot express the needed relation or text matching.
 */
export class BasePage {
    protected constructor(protected browser: Browser) { }

    protected async find(css: string): Promise<WebElement> {
        return this.browser.find(css);
    }

    protected async click(css: string): Promise<void> {
        await (await this.find(css)).click();
    }

    protected async type(css: string, text: string): Promise<void> {
        await (await this.find(css)).sendKeys(text);
    }

    protected async waitVisible(css: string, timeout = 10000): Promise<void> {
        await this.browser.waitUntilVisible(css, timeout);
    }

    protected async waitXpath(xpath: string, timeout = 10000): Promise<WebElement> {
        const el = await this.browser.driver.wait(until.elementLocated(By.xpath(xpath)), timeout);
        await this.browser.driver.wait(until.elementIsVisible(el), timeout / 2);
        return el;
    }

    protected async safeClick(css: string): Promise<boolean> {
        try { await this.click(css); return true; } catch { return false; }
    }

    protected async getText(css: string): Promise<string> {
        return (await this.find(css)).getText();
    }
}
