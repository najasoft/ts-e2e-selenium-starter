import { WebElement } from "selenium-webdriver";
import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./common/BasePage";

export class HomePage extends BasePage {
    constructor(protected browser: BrowserWrapper) {
        super(browser);
    }

    private sliderLocator = '#slider-carousel';
    private signUpLoginLocator = "a[href='/login']";
    private viewProductLocator = ".product-image-wrapper .choose a";

    async waitForSliderVisible(): Promise<WebElement> {
        return await this.waitVisible(this.sliderLocator);
    }
    async signUpLoginClick(): Promise<void> {
        await this.click(this.signUpLoginLocator);
    }

    // View the first product 
    public async viewFirstProduct(): Promise<void> {

        const elt = await this.waitVisible(this.viewProductLocator);
        await this.browser.scrollTo(elt);
        await elt.click();
    }



}