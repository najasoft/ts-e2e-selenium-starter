/*
# TC_007: Verify Test Cases Page

## Objective

Verify navigation from the home page to the Test Cases page.*/

import { arch } from "node:os";
import { BrowserWrapper } from "../lib/browser";
import { HomePage } from "../pages/HomePage";
import { TestCasesPage } from "../pages/TestCasesPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";

(async (): Promise<void> => {

    // 1. Launch browser
    const browser = new BrowserWrapper();
    try {
        // 2. Navigate to url `http://automationexercise.com`
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);

        // 3. Verify that home page is visible successfully
        await homePage.waitForSliderVisible();

        // 4. Click on **'Test Cases'** button
        await homePage.header.gotoTestCases();
        const testCasesPage = new TestCasesPage(browser);

        // 5. Verify user is navigated to test cases page successfully
        const actualTitle = await testCasesPage.getTestCasesTitle();
        const expectedTitle = "TEST CASES";
        assert.strictEqual(actualTitle, expectedTitle, `${expectedTitle} is expected, but got ${actualTitle}`)
    }
    catch (err) { console.log(` Error:${err}`) }
    finally {
        await browser.quit();
    }


})();

