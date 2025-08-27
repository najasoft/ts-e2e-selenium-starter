/*
# TC_010: Verify Subscription in Cart page

## Objective

Verify that newsletter subscription works from the cart page footer.

*/

import { BrowserWrapper } from "../lib/browser";
import { HomePage } from "../pages/HomePage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";
import { CartPage } from "../pages/CartPage";

(async (): Promise<void> => {
    // 1. Launch browser
    const browser: BrowserWrapper = new BrowserWrapper();
    try {
        // 2. Navigate to url `http://automationexercise.com`
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);
        // 3. Verify that home page is visible successfully
        await homePage.waitForSliderVisible();
        const expectedHomePageTitle = "Automation Exercise";
        const actualHomePageTitle = await homePage.getTitle();
        assert.strictEqual(actualHomePageTitle, expectedHomePageTitle, `${expectedHomePageTitle} is expected, but got ${actualHomePageTitle}`);

        // 4. Click 'Cart' button
        await homePage.header.gotoCart();
        const cartPage = new CartPage(browser);
        // 5. Scroll down to footer
        const footer = cartPage.footer;
        await footer.scroll();


        // 6. Verify text **'SUBSCRIPTION'**
        const expectedFooterTitle = 'SUBSCRIPTION';
        const actualFooterTitle = await footer.getTitle();
        assert.strictEqual(actualFooterTitle, expectedFooterTitle, `${expectedFooterTitle} is expected, but got ${actualFooterTitle}`);
        // 7. Enter email address in input and click arrow button
        const email = "tester@gmail.com";
        await footer.Subscribe(email);


        // 8. Verify success message **'You have been successfully subscribed!'** is visible
        const expectedSubscribedMessage = 'You have been successfully subscribed!';
        const actualSubcribedMessage = await footer.getSubscribedMessage();
        assert.strictEqual(actualSubcribedMessage, expectedSubscribedMessage, `${expectedSubscribedMessage} is expected, but got ${actualSubcribedMessage}`);

    }
    catch (err) { console.log(err); }
    finally {
        await browser.quit();
    }
})();
