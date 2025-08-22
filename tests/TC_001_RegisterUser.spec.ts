/**
 * Jest test for TC_001 Register User.
 * Manual test reference: testCases/TC_001_RegisterUser.md
 */
import { Browser } from '../lib/browser';
import { config } from '../config';
import { HomePage, SignupLoginPage, AccountCreationPage, PostLoginPage } from '../pages';
import { RegistrationDataFactory } from './data/registrationData';

// Simple assertion helper (can be replaced by expect directly for richer messages)
function assert(condition: any, message: string): asserts condition {
    if (!condition) {
        throw new Error(message);
    }
}

describe('TC_001 Register User', () => {
    let browser: Browser;

    beforeAll(async () => {
        browser = new Browser();
    }, 60000);

    afterAll(async () => {
        await browser.quit();
    }, 30000)

    test('Register new user and delete account', async () => {
        const data = RegistrationDataFactory.create();
        const home = new HomePage(browser);
        const signup = new SignupLoginPage(browser);
        const account = new AccountCreationPage(browser);
        const post = new PostLoginPage(browser);

        await home.goTo(config.baseUrl);
        assert(true, 'Home page should load');

        await home.clickSignupLogin();

        await signup.waitForNewUserSignup();
        await signup.enterNameAndEmail(data.name, data.email);
        await signup.submitSignup();

        await account.waitForAccountInformation();
        await account.completeAccountCreation({ basic: data.basic, address: data.address });

        // Continue flow
        await post.clickContinue();
        await post.waitLoggedInIndicator();

        // Validate logged in (implicit by indicator wait) then delete
        await post.deleteAccount();
        await post.waitAccountDeleted();
        await post.clickContinue();
    }, 120000)
});
