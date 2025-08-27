import { ThenableWebDriver, WebElement } from "selenium-webdriver";
import { BrowserWrapper } from "../../lib/browser";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export abstract class BasePage {
    public header: Header;
    public footer: Footer;
    constructor(protected readonly browser: BrowserWrapper) {
        this.header = new Header(this.browser);
        this.footer = new Footer(this.browser);
    }

    // wait visible css selector
    protected async waitVisible(selector: string, timeout?: number): Promise<WebElement> {
        return this.browser.waitVisible(selector, timeout);
    }

    // click
    protected async click(selector: string): Promise<void> {
        await this.browser.click(selector);

    }

    // type 
    protected async type(selector: string, text: string): Promise<void> {
        await this.browser.type(selector, text);
    }

    public async getTitle(): Promise<string> {
        return await this.browser.getTitle();
    }






}