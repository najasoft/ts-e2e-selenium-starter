import { Browser } from '../lib/browser';
import { config } from '../config';
import { HomePage } from '../pages/HomePage';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { AccountCreationPage } from '../pages/AccountCreationPage';
import { PostLoginPage } from '../pages/PostLoginPage';

// Minimal assertion helpers (avoid adding external deps / Node type reliance)
function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error('ASSERTION FAILED: ' + message);
}

function assertMatch(actual: string, regex: RegExp, message: string): void {
  if (!regex.test(actual)) throw new Error(`ASSERTION FAILED: ${message}. Actual=\\n${actual}`);
}

/**
 * TC_001: Register User
 * Manual test reference: testCases/TC_001_RegisterUser.md
 * Automates new user registration and cleanup (account deletion).
 */
(async () => {
  const browser = new Browser();
  try {
    const home = new HomePage(browser);
    const signupLogin = new SignupLoginPage(browser);
    const account = new AccountCreationPage(browser);
    const post = new PostLoginPage(browser);

    // Navigate and open signup
    await home.goTo(config.baseUrl);
    console.log('Opened home page');
    await home.clickSignupLogin();
    console.log('Opened signup/login page');

    // Initial signup (name + email)
    await signupLogin.waitForNewUserSignup();
    const uniqueEmail = 'testuser_' + Date.now() + '@example.com';
    await signupLogin.enterNameAndEmail('Test User', uniqueEmail);
    console.log('Entered signup credentials: ' + uniqueEmail);
    await signupLogin.submitSignup();
    console.log('Submitted initial signup');

    // Account creation details
    await account.waitForAccountInformation();
    const infoHeader = await account.getAccountInfoHeaderText();
    assert(infoHeader.length > 0, 'Account info header should have text');
    await account.completeAccountCreation({
      basic: { password: 'Test@123', day: '10', month: 'May', year: '1990', gender: 'mr' },
      address: { firstName: 'Test', lastName: 'User', company: 'TestCompany', address1: '123 Main St', address2: 'Suite 100', country: 'Canada', state: 'Quebec', city: 'Montreal', zipcode: 'H1A1A1', mobile: '1234567890' }
    });
    const createdHeader = await account.getAccountCreatedHeaderText();
    assertMatch(createdHeader.toUpperCase(), /ACCOUNT CREATED|CREATED/i, 'Account creation confirmation missing');
    console.log('Account created (asserted)');

    // Continue to post-login
    await post.clickContinue();
    await post.waitLoggedInIndicator();
    const loggedInText = await post.getLoggedInIndicatorText();
    assertMatch(loggedInText, /Logged in as/i, 'Logged-in indicator text mismatch');
    console.log('Logged in indicator visible (asserted)');

    // Delete account
    await post.deleteAccount();
    await post.waitAccountDeleted();
    const deletedHeader = await post.getAccountDeletedHeaderText();
    assertMatch(deletedHeader.toUpperCase(), /ACCOUNT DELETED|DELETED/i, 'Account deleted confirmation missing');
    console.log('Account deleted (asserted)');
    await post.clickContinue();
    console.log('Test completed successfully ✅');
  } catch (err) {
    console.error('❌ Test failed:', err);
  } finally {
    await browser.quit();
  }
})().catch(err => console.log(err));


