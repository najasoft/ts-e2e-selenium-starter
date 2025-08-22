import { BrowserWrapper } from "../lib/browser";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";

/*
# TC_003: Login User with incorrect email and password
## Objective
Automate the scenario: **Login User with incorrect email and password**.

*/
(async () => {
    // 1. Launch browser
    const browser = new BrowserWrapper();
    // 2. Navigate to url 'http://automationexercise.com'
    try {
        await browser.goto(config.baseUrl);
        // 3. Click on 'Signup / Login' button
        const homePage = new HomePage(browser);
        homePage.signUpLoginClick();
        // 4. Verify 'Login to your account' is visible
        const loginPage = new LoginPage(browser);
        const loginPageHeader = await loginPage.getHeaderText();
        const expectedLoginPageHeader = 'Login to your account';
        assert.strictEqual(expectedLoginPageHeader, loginPageHeader, `Expected '${expectedLoginPageHeader}' but got ${loginPageHeader}`);

        // 5. Enter incorrect email address and password and 6. Click 'login' button
        await loginPage.login(config.email, config.password);

        // 7. Verify error 'Your email or password is incorrect!' is visible
        const expectedErrorMessage = 'Your email or password is incorrect!';
        const actualErrorMessage = await loginPage.getLoginErrorText();
        assert.strictEqual(actualErrorMessage, expectedErrorMessage, `Expected '${expectedErrorMessage}, got '${actualErrorMessage}`)



    }
    catch (err) {
        console.log(` Error: ${err}`);
    }

    finally {
        await browser.quit();
    }

})();
