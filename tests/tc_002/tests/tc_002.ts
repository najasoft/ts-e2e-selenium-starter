import { BrowserWrapper } from "../lib/browser";
import { DashboardPage } from "../pages/DashboardPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";
/*
# TC_002: Login User with correct email and password
## Objective
Automate the scenario: **Login User with correct email and password**.*/


(async (): Promise<void> => {
    // 1. Launch browser
    const browser = new BrowserWrapper();
    // 2. Navigate to url 'http://automationexercise.com'
    await browser.goto(config.baseUrl);
    // 3. Verify that home page is visible successfully
    // slider
    const homePage: HomePage = new HomePage(browser);
    try {
        await homePage.waitForSliderVisible();
        // 4. Click on 'Signup / Login' button
        await homePage.signUpLoginClick();
        // 5. Verify 'Login to your account' is visible
        const loginPage = new LoginPage(browser);
        const headerLoginPage = await loginPage.getHeaderText();
        const expectedLoginHeaderText = 'Login to your account';
        assert.strictEqual(headerLoginPage.trim(), expectedLoginHeaderText);
        // 6. Enter correct email address and password
        const dashboard: DashboardPage = await loginPage.login(config.email, config.password);


        // 7. Click 'login' button 
        // - already done


        // 8. Verify that 'Logged in as username' is visible
        const loggedInUserMessage = await dashboard.getLoggedInMessage();
        const expectedMessage = `Logged in as ${config.name}${config.email}`;
        assert.strictEqual(loggedInUserMessage, expectedMessage, `Got ${loggedInUserMessage} but ${expectedMessage} is expected `);


        // 9. Click 'Delete Account' button
        const deleteAccountPage = await dashboard.deleteAccount();


        // 10. Verify that 'ACCOUNT DELETED!' is visible
        const expectedDeletionMessage = 'ACCOUNT DELETED!';
        const actualDeleteMessage = await deleteAccountPage.getAccountDeletedMessage();
        assert.strictEqual(expectedDeletionMessage, actualDeleteMessage.trim());
        await deleteAccountPage.continue();

    }
    catch (err) {
        console.log(`Error: ${err}`);
    }
    finally {
        await browser.quit();
    }



})();








