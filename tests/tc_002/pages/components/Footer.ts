import { BrowserWrapper } from "../../lib/browser";

export class Footer {
    constructor(private browser: BrowserWrapper) { }

    private readonly footerLocator = "#footer";
    private readonly footerTitle = "#footer h2";
    private readonly emailSelector = "#susbscribe_email";
    private readonly subscribeBtn = "#subscribe";
    public async scroll(): Promise<void> {
        await this.browser.scrollTo(this.footerLocator);
    }

    public async getTitle(): Promise<string> {
        const elt = await this.browser.waitVisible(this.footerTitle);
        const text = await elt.getText();
        return text;
    }

    public async Subscribe(email: string): Promise<void> {
        await this.browser.type(this.emailSelector, email);
        await this.browser.click(this.subscribeBtn);

    }

    private subscribedMessage = ".alert-success";
    public async getSubscribedMessage(): Promise<string> {
        const elt = await this.browser.waitVisible(this.subscribedMessage);
        const text = await elt.getText();
        return text;

    }

}