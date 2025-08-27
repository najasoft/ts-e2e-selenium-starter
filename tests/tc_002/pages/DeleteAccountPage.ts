import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./common/BasePage";

export class DeleteAccountPage extends BasePage {

    constructor(protected browser: BrowserWrapper) {
        super(browser);
    }


    private accountDeletedMessageLocator = "h2[data-qa='account-deleted']";
    private continueBtnLocator = "a[data-qa='continue-button']";

    public async getAccountDeletedMessage(): Promise<string> {
        const etl = await this.waitVisible(this.accountDeletedMessageLocator);
        return await etl.getText();
    }
    public async continue(): Promise<void> {
        return this.click(this.continueBtnLocator);
    }



}