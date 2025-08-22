import { Browser } from '../lib/browser';
import { BasePage } from './BasePage';

/** AccountCreationPage represents the form where the user fills detailed account info. */
export class AccountCreationPage extends BasePage {
    private readonly genderMr = '#id_gender1';
    private readonly genderMrs = '#id_gender2';
    private readonly password = '#password';
    private readonly day = '#days';
    private readonly month = '#months';
    private readonly year = '#years';
    private readonly newsletter = '#newsletter';
    private readonly optin = '#optin';
    private readonly firstName = '#first_name';
    private readonly lastName = '#last_name';
    private readonly company = '#company';
    private readonly address1 = '#address1';
    private readonly address2 = '#address2';
    private readonly country = '#country';
    private readonly state = '#state';
    private readonly city = '#city';
    private readonly zipcode = '#zipcode';
    private readonly mobile = '#mobile_number';
    private readonly createBtn = 'button[data-qa="create-account"]';
    private readonly accountInfoHeader = 'div.login-form h2 b, div.signup-form h2 b, #form h2 b';
    private readonly accountCreatedHeader = 'h2[data-qa="account-created"] b, #form h2 b';

    constructor(browser: Browser) { super(browser); }

    async waitForAccountInformation(): Promise<void> {
        await this.waitVisible(this.accountInfoHeader);
    }

    async fillBasicInfo(options: { password: string; day: string; month: string; year: string; gender?: 'mr' | 'mrs'; }): Promise<void> {
        if (options.gender === 'mr') await this.click(this.genderMr);
        if (options.gender === 'mrs') await this.click(this.genderMrs);
        await this.type(this.password, options.password);
        await this.type(this.day, options.day);
        await this.type(this.month, options.month);
        await this.type(this.year, options.year);
    }

    async toggleNewsletters(): Promise<void> {
        await this.click(this.newsletter);
        await this.click(this.optin);
    }

    async fillAddress(data: { firstName: string; lastName: string; company: string; address1: string; address2: string; country: string; state: string; city: string; zipcode: string; mobile: string; }): Promise<void> {
        await this.type(this.firstName, data.firstName);
        await this.type(this.lastName, data.lastName);
        await this.type(this.company, data.company);
        await this.type(this.address1, data.address1);
        await this.type(this.address2, data.address2);
        await this.type(this.country, data.country);
        await this.type(this.state, data.state);
        await this.type(this.city, data.city);
        await this.type(this.zipcode, data.zipcode);
        await this.type(this.mobile, data.mobile);
    }

    async submitCreateAccount(): Promise<void> {
        await this.click(this.createBtn);
    }

    async waitForAccountCreated(): Promise<void> {
        await this.waitVisible(this.accountCreatedHeader);
    }

    async getAccountInfoHeaderText(): Promise<string> {
        return this.getText(this.accountInfoHeader);
    }

    async getAccountCreatedHeaderText(): Promise<string> {
        return this.getText(this.accountCreatedHeader);
    }

    async completeAccountCreation(payload: { basic: { password: string; day: string; month: string; year: string; gender?: 'mr' | 'mrs'; }; address: { firstName: string; lastName: string; company: string; address1: string; address2: string; country: string; state: string; city: string; zipcode: string; mobile: string; }; }): Promise<void> {
        await this.fillBasicInfo(payload.basic);
        await this.toggleNewsletters();
        await this.fillAddress(payload.address);
        await this.submitCreateAccount();
        await this.waitForAccountCreated();
    }
}
