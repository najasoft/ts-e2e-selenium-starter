import { Browser, Builder, By, ThenableWebDriver, until, WebElement } from "selenium-webdriver";

export class BrowserWrapper {
    private driver: ThenableWebDriver;
    constructor() {
        const builder = new Builder().forBrowser(Browser.CHROME);
        this.driver = builder.build();
    }
    async goto(url: string): Promise<void> { await this.driver.get(url); }
    async find(selector: string, selectorType: string = 'css'): Promise<WebElement> { return await this.driver.findElement(By.css(selector)) }
    async waitVisible(css: string, timeout: number = 5000): Promise<WebElement> {
        const elt = await this.driver.wait(until.elementLocated(By.css(css)), timeout);
        await this.driver.wait(until.elementIsVisible(elt), timeout);
        return elt;
    }
    async quit(): Promise<void> { await this.driver.quit(); }
}