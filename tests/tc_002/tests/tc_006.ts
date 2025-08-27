import { contactData } from "../data/UserData";
import { BrowserWrapper } from "../lib/browser";
import { ContactUsPage } from "../pages/ContactUsPage";
import { HomePage } from "../pages/HomePage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";

/*# TC_006: Contact Us Form

## Objective

Verify that the contact form can be submitted successfully with an attachment and a success message is displayed.
*/
(async (): Promise<void> => {
    // 1. Launch browser
    const browser = new BrowserWrapper();

    try {
        // 2. Navigate to url `http://automationexercise.com`
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);
        await homePage.waitForSliderVisible();
        // 3. Click on **'Contact Us'** button
        await homePage.header.gotoContactUs();
        // 4. Verify **'GET IN TOUCH'** is visible
        const contactUs = new ContactUsPage(browser);
        const expectedText = 'GET IN TOUCH';
        const actualText = await contactUs.getInTouchText();
        assert.strictEqual(actualText, expectedText, `${expectedText} is expected, but got ${actualText}`);
        // 5. Enter name, email, subject and message
        await contactUs.fillContactData(contactData);
        // 6. Upload file
        const fileName = 'file.txt';
        const filePath = "../assets/" + fileName;
        const actualFileName = await contactUs.uploadFile(filePath);
        assert.ok(actualFileName.includes(fileName), `${actualFileName} should contains ${fileName}`);
        // 7. Click **'Submit'** button
        await contactUs.submit();

        // 8. Click OK button
        await browser.acceptAlert();

        // 9. Verify success message **'Success! Your details have been submitted successfully.'** is visible
        const expectedSuccessMessage = 'Success! Your details have been submitted successfully.';
        const actualSuccessMessage = await contactUs.getSuccessMessage();
        assert.strictEqual(actualSuccessMessage, expectedSuccessMessage, `${expectedSuccessMessage} is expected, but got ${actualSuccessMessage}`);

        //10. Click **'Home'** button and verify that landed to home page successfully
        await contactUs.homeButtonClick();
        await homePage.waitForSliderVisible();
        const homePageTitle = await homePage.getTitle();
        const expectedHomePageTitle = "Automation Exercise";
        assert.strictEqual(homePageTitle.trim(), expectedHomePageTitle, `${expectedHomePageTitle} is expected, but got ${homePageTitle}`);




    }
    catch (err) {
        console.log(`Error:${err}`);
    }
    finally {
        await browser.quit();
    }
})();
