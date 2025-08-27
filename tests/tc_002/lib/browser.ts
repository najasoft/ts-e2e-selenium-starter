import { Actions, Alert, Browser, Builder, By, ThenableWebDriver, until, WebElement } from "selenium-webdriver";

export class BrowserWrapper {
    public async getTitle(): Promise<string> {
        return await this.driver.getTitle();
    }
    private driver: ThenableWebDriver;
    constructor() {
        const builder = new Builder().forBrowser(Browser.CHROME);
        this.driver = builder.build();
        this.driver.manage().window().maximize();
    }
    public async goto(url: string): Promise<void> { await this.driver.get(url); }
    public async find(selector: string, selectorType: string = 'css'): Promise<WebElement> { return await this.driver.findElement(By.css(selector)) }
    public async findElements(selector: string, selectorType: string = 'css'): Promise<WebElement[]> {
        return await this.driver.findElements(By.css(selector));
    }
    public async waitVisible(selector: string, timeout: number = 5000): Promise<WebElement> {
        const elt = await this.driver.wait(until.elementLocated(By.css(selector)), timeout);
        await this.driver.wait(until.elementIsVisible(elt), timeout);
        return elt;
    }
    // At least one element of a list is visible
    public async isAnyVisible(selector: string, timeout: number = 5000): Promise<boolean> {
        await this.driver.wait(until.elementsLocated(By.css(selector)), timeout);
        let visible = false;
        await this.driver.wait(async () => {
            const elts = await this.driver.findElements(By.css(selector));
            for (const elt of elts) {
                try {
                    if (await elt.isDisplayed()) { visible = true; return true; }
                }
                catch { /** Ignore */ }
            };
            return false;
        }, timeout);
        return visible;
    }
    public async quit(): Promise<void> { await this.driver.quit(); }

    // alert
    public async waitForAlert(timeout = 5000): Promise<Alert> {
        await this.driver.wait(until.alertIsPresent, timeout, "Alert not present");
        return await this.driver.switchTo().alert();
    }

    public async acceptAlert(): Promise<void> {
        const alert = await this.waitForAlert();
        await alert.accept();
    }
    public async dismissAlert(): Promise<void> {
        const alert = await this.waitForAlert();
        await alert.dismiss();
    }
    public async getAlertText(): Promise<string> {
        const alert = await this.waitForAlert();
        return await alert.getText();
    }

    public async scrollTo(selector: string | WebElement): Promise<void> {
        if (selector instanceof WebElement) {
            await this.driver.executeScript("arguments[0].scrollIntoView(true)", selector);
            return;
        }
        const elt = await this.waitVisible(selector);
        await this.driver.executeScript("arguments[0].scrollIntoView(true)", elt);


    }
    public async type(selecor: string, text: string): Promise<void> {
        const elt: WebElement = await this.find(selecor);
        await elt.sendKeys(text);
    }
    public async click(selector: string): Promise<void> {
        const elt = await this.find(selector);

        await elt.click();
    }
    public async hover(elt: WebElement): Promise<void> {
        const actions = this.driver.actions();
        await actions.move({ origin: elt }).perform();
    }





}