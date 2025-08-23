import { WebElement } from "selenium-webdriver";
import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
    constructor(protected browser: BrowserWrapper) {
        super(browser);
    }

    private sliderLocator = '#slider-carousel';
    private signUpLoginLocator = "a[href='/login']";

    async waitForSliderVisible(): Promise<WebElement> {
        return await this.waitVisible(this.sliderLocator);
    }
    async signUpLoginClick(): Promise<void> {
        await this.click(this.signUpLoginLocator);
    }



}