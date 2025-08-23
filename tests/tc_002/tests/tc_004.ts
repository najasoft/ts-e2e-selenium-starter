/*
# TC_004: Logout User

## Objective

Verify that a logged-in user can successfully log out and is redirected to the login page.
*/

import { userData } from "../data/UserData";
import { BrowserWrapper } from "../lib/browser";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert"
async function isLoginPage(loginPage: LoginPage): Promise<void> {
    const actualLoginHeaderText = await loginPage.getHeaderText();
    const expectedLoginHeaderText = 'Login to your account';
    assert.strictEqual(actualLoginHeaderText.trim(), expectedLoginHeaderText, `"${expectedLoginHeaderText}" is expected, but got ${actualLoginHeaderText} `);
}

(async () => {
    // 1. Launch browser
    const browser = new BrowserWrapper();
    try {
        // 2. Navigate to url `http://automationexercise.com`
        await browser.goto(config.baseUrl);

        // 3. Verify that home page is visible successfully
        const homePage = new HomePage(browser);
        await homePage.waitForSliderVisible();
        // 4. Click on **'Signup / Login'** button
        await homePage.signUpLoginClick();
        // 5. Verify **'Login to your account'** is visible
        const loginPage = new LoginPage(browser);
        await isLoginPage(loginPage);
        // 6. Enter correct email address and password
        // 7. Click **'login'** button
        const dashboardPage = await loginPage.login(userData.email, userData.password);
        // 8. Verify that **'Logged in as username'** is visible
        const loggedInMessage = await dashboardPage.getLoggedInMessage();
        const expectLoggedInMessage = `Logged in as ${userData.name}${userData.email}`;
        assert.strictEqual(loggedInMessage, expectLoggedInMessage, `${expectLoggedInMessage} is expected, but got ${loggedInMessage}`)
        // 9. Click **'Logout'** button
        await dashboardPage.logout();
        // 10. Verify that user is navigated to login page
        await isLoginPage(loginPage);

    }
    catch (err) {
        console.log(`Error: ${err}`);
    }
    finally {
        await browser.quit();
    }

})();


