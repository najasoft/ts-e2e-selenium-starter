import { ThenableWebDriver } from "selenium-webdriver";
import { BasePage } from "./common/BasePage";
import { BrowserWrapper } from "../lib/browser";

export class SignupPage extends BasePage {
    constructor(browser: BrowserWrapper) {
        super(browser);
    }
}