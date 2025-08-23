import { BrowserWrapper } from "../lib/browser";
import { DeleteAccountPage } from "./DeleteAccountPage";
import { HomePage } from "./HomePage";

export class DashboardPage extends HomePage {
    constructor(protected browser: BrowserWrapper) {
        super(browser)
    }

    // logged in message
    // xpath equivalent: //a[i[contains(@class,'fa-user')]]
    private loggedInMessageLocator = "a:has(> i.fa-user)";

    //delete button
    private deleteBtnLocator = "a[href='/delete_account']"
    // logout button
    private logoutButtonLocator = "a[href='/logout']";


    public async getLoggedInMessage(): Promise<string> {
        const elt = await this.waitVisible(this.loggedInMessageLocator);
        const message = await elt.getText();
        return message;
    }

    public async deleteAccount(): Promise<DeleteAccountPage> {
        await this.click(this.deleteBtnLocator);
        return new DeleteAccountPage(this.browser);
    }

    public async logout(): Promise<void> {
        await this.click(this.logoutButtonLocator);
    }


}