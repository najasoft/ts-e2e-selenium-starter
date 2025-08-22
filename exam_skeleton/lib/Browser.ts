import 'chromedriver';
import { Builder, By, until, ThenableWebDriver, WebElement } from 'selenium-webdriver';
import { examConfig } from '../config';

export class BrowserWrapper {
    driver: ThenableWebDriver;
    constructor() {
        const builder = new Builder().forBrowser('chrome');
        // (Optionnel) ajouter des options headless si nécessaire.
        this.driver = builder.build();
    }
    async goto(url: string) { await this.driver.get(url); }
    async find(css: string) { return this.driver.findElement(By.css(css)); }
    async findAll(css: string) { return this.driver.findElements(By.css(css)); }
    async waitVisible(css: string, timeout?: number) {
        const t = timeout ?? examConfig.defaultTimeoutMs;
        const el = await this.driver.wait(until.elementLocated(By.css(css)), t);
        await this.driver.wait(until.elementIsVisible(el), t);
        return el;
    }
    async quit() { await this.driver.quit(); }
}
