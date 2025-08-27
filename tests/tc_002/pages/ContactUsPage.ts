import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./common/BasePage";
import { ContactData } from "../data/UserData";
import * as path from 'path';

export class ContactUsPage extends BasePage {
    constructor(browser: BrowserWrapper) {
        super(browser);
    }
    private getInTouch = '.contact-form h2';
    private name = "input[data-qa='name']";
    private email = "input[data-qa='email']";
    private subject = "input[data-qa='subject']";
    private message = "textarea[data-qa='message']";
    private UploadFileButton = "input[name='upload_file']";
    private submitBtn = "input[data-qa='submit-button']";
    private successMessage = ".alert-success";
    private homeButton = ".fa-angle-double-left";



    public async getInTouchText(): Promise<string> {
        const elt = await this.waitVisible(this.getInTouch);
        const text = await elt.getText();
        return text;
    }
    public async fillContactData(data: ContactData): Promise<void> {
        await this.type(this.name, data.name);
        await this.type(this.email, data.email);
        await this.type(this.subject, data.subject);
        await this.type(this.message, data.message);
    }


    public async uploadFile(filePath: string): Promise<string> {
        const file = path.resolve(__dirname, filePath);
        const elt = await this.browser.find(this.UploadFileButton);
        await this.type(this.UploadFileButton, file);
        const fileName: string = await elt.getAttribute('value');
        return fileName;


    }
    public async submit(): Promise<void> {
        await this.click(this.submitBtn);
    }

    public async getSuccessMessage(): Promise<string> {
        const elt = await this.browser.waitVisible(this.successMessage);
        const message = await elt.getText();
        return message;
    }

    public async homeButtonClick(): Promise<void> {
        const elt = await this.browser.find(this.homeButton);
        await elt.click();
    }
}