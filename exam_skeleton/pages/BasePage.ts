import { BrowserWrapper } from '../lib/Browser';
import { WebElement } from 'selenium-webdriver';

/**
 * BasePage provides common functionality for all page objects.
 * Reduces duplication and standardizes browser interactions.
 */
export abstract class BasePage {
    constructor(protected browser: BrowserWrapper) { }

    // Common waits
    protected async waitVisible(selector: string, timeout?: number): Promise<WebElement> {
        return this.browser.waitVisible(selector, timeout as any);
    }

    // Common actions with built-in waits
    protected async click(selector: string): Promise<void> {
        const el = await this.browser.find(selector);
        await el.click();
    }

    protected async type(selector: string, text: string, clear = true): Promise<void> {
        const el = await this.browser.find(selector);
        if (clear) await el.clear();
        await el.sendKeys(text);
    }

    protected async getText(selector: string): Promise<string> {
        const el = await this.browser.find(selector);
        return await el.getText();
    }

    // Safe operations (returns boolean instead of throwing)
    protected async safeClick(selector: string): Promise<boolean> {
        try {
            await this.click(selector);
            return true;
        } catch {
            return false;
        }
    }

    protected async isVisible(selector: string): Promise<boolean> {
        try {
            await this.browser.waitVisible(selector, 1000);
            return true;
        } catch {
            return false;
        }
    }

    // Navigation helpers
    protected async getCurrentUrl(): Promise<string> {
        return this.browser.driver.getCurrentUrl();
    }

    protected async getPageTitle(): Promise<string> {
        return this.browser.driver.getTitle();
    }

    // Debugging helper
    protected async getOuterHTML(selector: string): Promise<string> {
        const el = await this.browser.find(selector);
        return await el.getAttribute('outerHTML');
    }

    // Generic wait utility
    protected async waitUntil(
        label: string,
        condition: () => Promise<boolean>,
        timeout = 7000,
        interval = 100
    ): Promise<void> {
        const start = Date.now();
        while (Date.now() - start < timeout) {
            if (await condition()) return;
            await new Promise(resolve => setTimeout(resolve, interval));
        }
        throw new Error(`Wait timeout: ${label} (${timeout}ms)`);
    }
}
