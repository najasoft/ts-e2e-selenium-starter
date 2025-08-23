import { Browser, Builder, By, until, WebDriver, WebElement } from "selenium-webdriver";
import { config } from "../config";
import { RegistrationDataFactory } from "./data/registrationData";
import { exit } from "node:process";
async function waitForVisibility(locator: By, driver: WebDriver): Promise<WebElement | undefined> {
    try {
        const elt: WebElement = await driver.wait(until.elementLocated(locator), 5000);
        await driver.wait(until.elementIsVisible(elt), 5000);
        return elt;
    }
    catch (err) {
        console.log(err);
        return;
    }
}
async function runTest01(): Promise<void> {
    let lastStep = "START";
    const mark = (s: string) => { lastStep = s; console.log(`[STEP] ${s}`); };
    let driver: WebDriver | null = null;
    try {
        // 1. Launch browser
        mark("INIT_DRIVER");
        driver = await new Builder().forBrowser(Browser.CHROME).build();
        mark("MAXIMIZE_WINDOW"); // (optional) maximize
        await driver.manage().window().maximize();

        // 2. Navigate to url 'http://automationexercise.com'
        mark("NAVIGATE_BASE_URL");
        await driver.get(config.baseUrl);

        // 3. Verify that home page is visible successfully (login link present & visible)
        mark("LOCATE_LOGIN_BTN");
        const loginBtnLocator: By = By.css("a[href='/login']");
        const loginBtn: WebElement = await driver.wait(until.elementLocated(loginBtnLocator), 5000);
        mark("WAIT_LOGIN_BTN_VISIBLE");
        await driver.wait(until.elementIsVisible(loginBtn), 5000);

        // 4. Click on 'Signup / Login' button
        mark("CLICK_LOGIN_LINK");
        await loginBtn.click();

        // 5. Verify 'New User Signup!' is visible (direct CSS locator on form container)
        mark("LOCATE_SIGNUP_HEADER");
        const signupHeaderLocator = By.css(".signup-form h2");
        const signupHeader = await driver.wait(until.elementLocated(signupHeaderLocator), 5000);
        mark("WAIT_SIGNUP_HEADER_VISIBLE");
        await driver.wait(until.elementIsVisible(signupHeader), 5000);
        const signupHeaderText = (await signupHeader.getText()).trim();
        if (signupHeaderText !== "New User Signup!") {
            throw new Error(`Unexpected signup header text: '${signupHeaderText}'`);
        }

        // 6. Enter name and email address
        mark("CREATE_TEST_DATA");
        const data = RegistrationDataFactory.create();
        mark("LOCATE_NAME_INPUT");
        const userNameBy: By = By.css("input[data-qa='signup-name']");
        mark("LOCATE_EMAIL_INPUT");
        const emailBy: By = By.css("input[data-qa='signup-email']");
        mark("FIND_NAME_INPUT_ELEMENT");
        const userName: WebElement = await driver.findElement(userNameBy);
        mark("FIND_EMAIL_INPUT_ELEMENT");
        const email: WebElement = await driver.findElement(emailBy);
        mark("TYPE_NAME");
        const nameString: string = data.name;
        console.log("#" + nameString);
        await userName.sendKeys(nameString);
        mark("TYPE_EMAIL");
        const emailString: string = data.email;
        console.log("#" + emailString);
        await userName.sendKeys(emailString);
        await email.sendKeys(emailString);


        // 7. Click 'Signup' button
        mark("LOCATE_SIGNUP_BUTTON");
        const signUpBtnBy: By = By.css("button[data-qa='signup-button']");
        const signUpBtn: WebElement = await driver.findElement(signUpBtnBy);
        mark("CLICK_SIGNUP_BUTTON");
        await signUpBtn.click();

        // 8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
        mark("LOCATE_BOLD_ELEMENTS");
        await driver.wait(until.elementsLocated(By.css("b")), 5000);
        const bolds = await driver.findElements(By.css("b"));
        mark("SCAN_BOLD_FOR_ACCOUNT_INFO_TEXT");
        let accountInfo: WebElement | undefined;

        for (const b of bolds) {
            const text = await b.getText();
            console.log(text);
            const t = (text).trim().toUpperCase();
            if (t.includes("ENTER ACCOUNT") || t.includes("ACCOUNT INFORMATION")) { accountInfo = b; break; }
        }
        if (!accountInfo) throw new Error("'ENTER ACCOUNT INFORMATION' section not found");
        mark("WAIT_ACCOUNT_INFO_VISIBLE");
        await driver.wait(until.elementIsVisible(accountInfo), 5000);

        // 9. Fill details: Title, Name, Email, Password, Date of birth 
        mark("LOCATE_GENDER1");
        const gender1 = await driver.findElement(By.css("#id_gender1"));
        mark("LOCATE_GENDER2");
        const gender2 = await driver.findElement(By.css("#id_gender2"));
        mark("CLICK_GENDER_IF_MATCH");
        if (data.basic.gender === "mr") await gender1.click();
        if (data.basic.gender === "mrs") await gender2.click();
        const pwdBy: By = By.css("input[data-qa='password'");
        const password: WebElement = await driver.findElement(pwdBy);
        const passString = data.basic.password;
        console.log("#" + passString)
        await password.sendKeys(passString);
        const daysBy = By.css("select[data-qa='days'] option");
        const days: WebElement[] = await driver.findElements(daysBy);
        for (const day of days) {
            const dayOfMonth = await day.getAttribute('value');
            if (dayOfMonth === data.basic.day) {
                await day.click();
            }
        }
        const monthsBy = By.css("select[data-qa='months'] option");
        const yearsBy = By.css("select[data-qa='years'] option");
        const months = await driver.findElements(monthsBy);
        for (const month of months) {
            const monthnumber = await month.getText();

            if (monthnumber === data.basic.month) {
                await month.click();
            }
        }
        const years = await driver.findElements(yearsBy);
        for (const year of years) {
            const yearnumber = await year.getAttribute('value');
            if (yearnumber === data.basic.year) {
                await year.click();
            }

        }

        // 10. Select checkbox 'Sign up for our newsletter!'
        const newsBy = By.id('newsletter');
        const news = await driver.findElement(newsBy);
        await news.click();
        await driver.executeScript("arguments[0].scrollIntoView({ block: 'start' })", news);
        // 11. Select checkbox 'Receive special offers from our partners!'

        const offersLocator = By.id('optin');
        const offers = await driver.findElement(offersLocator);

        await offers.click();
        // 12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
        const firstNameBy = By.css("input[data-qa='first_name']");
        const lastNameBy = By.css("input[data-qa='last_name']");
        const companyBy = By.css("input[data-qa='company']");
        const addressBy = By.css("input[data-qa='address']");
        const address2By = By.css("input[data-qa='address2']");
        const countryBy = By.css("select[data-qa='country'] option");
        const stateBy = By.css("input[data-qa='state']");
        const cityBy = By.css("input[data-qa='city']");
        const zipCodeBy = By.css("input[data-qa='zipcode']");
        const mobileNumberBy = By.css("input[data-qa='mobile_number']");
        const firstName = await driver.findElement(firstNameBy);
        await firstName.sendKeys(data.address.firstName);
        const lastName = await driver.findElement(lastNameBy);
        await lastName.sendKeys(data.address.lastName);
        const company = driver.findElement(companyBy);
        await company.sendKeys(data.address.company);
        const address = await driver.findElement(addressBy);
        await address.sendKeys(data.address.address1);
        const address2 = await driver.findElement(address2By);
        await address2.sendKeys(data.address.address2);
        const state = await driver.findElement(stateBy);
        await state.sendKeys(data.address.state);
        const city = await driver.findElement(cityBy);
        await city.sendKeys(data.address.city);
        await driver.executeScript("arguments[0].scrollIntoView({block:'start'})", city);
        const countries = await driver.findElements(countryBy);
        for (const country of countries) {
            const countryName = await country.getText();
            if (countryName === data.address.country) {
                await country.click();
            }
        }

        const zipcode = await driver.findElement(zipCodeBy);
        await zipcode.sendKeys(data.address.zipcode);
        const mobile = await driver.findElement(mobileNumberBy);
        await mobile.sendKeys(data.address.mobile);
        // 13. Click 'Create Account' button
        await driver.executeScript("arguments[0].scrollIntoView({block:'start'})", mobile);
        const createBy = By.css("button[data-qa='create-account'");
        const create = await driver.findElement(createBy);
        await create.click();
        // 14. Verify that 'ACCOUNT CREATED!' is visible
        const accountConfirmBy = By.css("h2[data-qa='account-created']");
        const accountConfirm = await driver.wait(until.elementLocated(accountConfirmBy));
        const accountText = await accountConfirm.getText();
        console.log("Account Text:" + accountText);
        if (accountText !== 'ACCOUNT CREATED!') {
            throw new Error("Account creation error");
        }
        // 15. Click 'Continue' button
        const continueBtnBy = By.css("a[data-qa='continue-button']");
        const continueBtn = await driver.findElement(continueBtnBy);
        continueBtn.click();
        // 16. Verify that 'Logged in as username' is visible
        const loggedInuserBy = By.css("a:has(> i.fa-user)");
        const loggedInuser = await driver.wait(until.elementLocated(loggedInuserBy), 5000);
        const message = await loggedInuser.getText();
        if (message !== ('Logged in as ' + data.name)) {
            throw (`Should be ${data.name}`);
        }
        console.log(message);
        // 17. Click 'Delete Account' button
        const deleteBtnLocator = By.css("a[href='/delete_account'");
        const deleteAccount = await driver.findElement(deleteBtnLocator);
        await deleteAccount.click();
        // 18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
        const accountDeletedTextBy = By.xpath("//b[text()='Account Deleted!']");
        const accountDeletedText = await driver.wait(until.elementLocated(accountDeletedTextBy), 5000);
        console.log(await accountDeletedText.getText());
        await driver.findElement(continueBtnBy).click();






        mark("END_OF_IMPLEMENTED_STEPS");
    } catch (err) {
        console.error(`TEST FAILED at step '${lastStep}':`, err);
        throw err;
    } finally {
        if (driver) {
            try { mark("QUIT_DRIVER"); await driver.quit(); } catch (e) { console.warn("Error quitting driver", e); }
        }
    }







    /*




10. Select checkbox 'Sign up for our newsletter!'
11. Select checkbox 'Receive special offers from our partners!'
12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
13. Click 'Create Account' button
14. Verify that 'ACCOUNT CREATED!' is visible
15. Click 'Continue' button
16. Verify that 'Logged in as username' is visible
17. Click 'Delete Account' button
18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
*/

}

runTest01().catch(e => console.error('Run error:', e));