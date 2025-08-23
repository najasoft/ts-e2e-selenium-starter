import { BrowserWrapper } from "../lib/browser";
import { HomePage } from "../pages/HomePage";
import { config } from "../utils/config";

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



    }
    catch (err) {
        console.log(`Error:${err}`);
    }
    finally {

    }
})();
/*
## Steps




4. Verify **'GET IN TOUCH'** is visible
5. Enter name, email, subject and message
6. Upload file
7. Click **'Submit'** button
8. Click OK button
9. Verify success message **'Success! Your details have been submitted successfully.'** is visible
10. Click **'Home'** button and verify that landed to home page successfully
*/