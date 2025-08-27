import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./common/BasePage";

export class TestCasesPage extends BasePage {

    constructor(protected readonly browser: BrowserWrapper) {
        super(browser);
    }
    private readonly title = "h2.title";

    public async getTestCasesTitle(): Promise<string> {
        const elt = await this.browser.waitVisible(this.title);
        const title = await elt.getText();
        return title;
    }



}