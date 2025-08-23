/**
 * # TC_005: Register User with existing email
## Objective
Verify that a user cannot register using an email address that is already registered.
*/

import { userData } from "../data/UserData";
import { BrowserWrapper } from "../lib/browser";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";
(async (): Promise<void> => {
    // 1. Launch browser  
    const browser: BrowserWrapper = new BrowserWrapper();
    try {
        // 2. Navigate to url `http://automationexercise.com`
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);
        await homePage.waitForSliderVisible();
        // 3. Click on **'Signup / Login'** button  
        await homePage.signUpLoginClick();
        // 4. Enter name and already registered email address and 5. Click **'Signup'** button 
        const loginPage = new LoginPage(browser);
        await loginPage.signup(userData.name, userData.email);
        // 6. Verify error **'Email Address already exist!'** is visible
        const expectedEmailAlreadyExistMessage = 'Email Address already exist!';
        const actualEmailAlreadyExistsMessage = await loginPage.getEmailAlreadyExistsMessage();
        assert.strictEqual(actualEmailAlreadyExistsMessage, expectedEmailAlreadyExistMessage,
            `${expectedEmailAlreadyExistMessage} is expected, but got ${actualEmailAlreadyExistsMessage}`);
    }
    catch (err) {
        console.log(`Error:${err}`);
    }
    finally {
        await browser.quit();
    }

})();
