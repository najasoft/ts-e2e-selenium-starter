/*
# TC_010: Verify Subscription in home page

## Objective

Verify that newsletter subscription works from the home page footer.

*/

import { BrowserWrapper } from "../lib/browser";
import { Footer } from "../pages/components/Footer";
import { HomePage } from "../pages/HomePage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";


(async (): Promise<void> => {
    // 1. Launch browser
    const browser = new BrowserWrapper();

    try {

        // 2. Navigate to url `http://automationexercise.com`
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);
        await homePage.waitForSliderVisible();
        // 3. Verify that home page is visible successfully
        const expectedHomePageTitle = "Automation Exercise";
        const actualHomePageTitle = (await homePage.getTitle()).trim();
        assert.strictEqual(actualHomePageTitle, expectedHomePageTitle, `${expectedHomePageTitle} is expected, but got ${actualHomePageTitle}`);
        // 4. Scroll down to footer
        const footer: Footer = homePage.footer;
        await footer.scroll();
        // 5. Verify text **'SUBSCRIPTION'**
        const expectedFooterTitle = "SUBSCRIPTION";
        const actualFooterTitle = await footer.getTitle();
        assert.strictEqual(actualFooterTitle, expectedFooterTitle, `${expectedFooterTitle} is expected, but got ${actualFooterTitle}`);
        // 6. Enter email address in input and click arrow button
        const email = "test@gmail.com";
        footer.Subscribe(email);
        // 7. Verify success message **'You have been successfully subscribed!'** is visible
        const expectedSubscribedMessage = "You have been successfully subscribed!";
        const actualSubcribedMessage = await footer.getSubscribedMessage();
        assert.strictEqual(actualSubcribedMessage, expectedSubscribedMessage, `${expectedSubscribedMessage} is expected, but got ${actualSubcribedMessage}`);

    }
    catch (err) { console.log(err) }
    finally {
        await browser.quit();
    }

})();
