import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./BasePage";
import { DashboardPage } from "./DashboardPage";

export class LoginPage extends BasePage {
    constructor(protected browser: BrowserWrapper) {
        super(browser);
    }

    //<h2>Login to your account</h2> 
    private headerTextLocator = ".login-form h2";
    // email field locator
    private emailLoginLocator = "input[data-qa='login-email']";
    private passwordLoginLocator = "input[data-qa='login-password']";
    private loginBtnLocator = "button[data-qa='login-button']";
    // login error message
    private loginErrorLocator = '.login-form form p';

    public async getHeaderText(): Promise<string> {
        const elt = await this.browser.waitVisible(this.headerTextLocator);
        return await elt.getText();
    }

    public async login(email: string, password: string): Promise<DashboardPage> {
        await this.type(this.emailLoginLocator, email);
        await this.type(this.passwordLoginLocator, password);
        await this.click(this.loginBtnLocator);
        return new DashboardPage(this.browser);
    }
    public async getLoginErrorText(): Promise<string> {
        const elt = await this.waitVisible(this.loginErrorLocator);
        const errorText = await elt.getText();
        return errorText;
    }




}