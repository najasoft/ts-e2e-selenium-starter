import { ThenableWebDriver, WebElement } from "selenium-webdriver";
import { BrowserWrapper } from "../lib/browser";

export abstract class BasePage {
    constructor(protected browser: BrowserWrapper) {

    }

    // wait visible css selector
    protected async waitVisible(selector: string, timeout?: number): Promise<WebElement> {
        return this.browser.waitVisible(selector, timeout);
    }

    // click
    protected async click(selector: string): Promise<void> {
        const elt = await this.browser.find(selector);
        await elt.click();
    }

    // type 
    protected async type(selector: string, text: string): Promise<void> {
        const elt: WebElement = await this.browser.find(selector);
        await elt.sendKeys(text);
    }






}