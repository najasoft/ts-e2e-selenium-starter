import { BrowserWrapper } from "../../lib/browser";
import { ContactUsPage } from "../ContactUsPage";

export type AuthState = "guest" | "user";
export class Header {
    constructor(protected browser: BrowserWrapper) { }
    private readonly contactUs = "a[href='/contact_us']";
    private readonly testCases = "a[href='/test_cases']";
    private readonly products = "a[href='/products']";
    private readonly cart = "a[href='/view_cart']"

    public async gotoContactUs(): Promise<void> {
        const elt = await this.browser.waitVisible(this.contactUs);
        await elt.click();
    }

    public async gotoTestCases(): Promise<void> {
        const elt = await this.browser.waitVisible(this.testCases);
        await elt.click();
    }
    public async gotoProducts(): Promise<void> {
        const elt = await this.browser.waitVisible(this.products);
        await elt.click();
    }
    public async gotoCart(): Promise<void> {
        const elt = await this.browser.waitVisible(this.cart);
        await elt.click();
    }


}