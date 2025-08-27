/*
# TC_009: Search Product

## Objective

Verify that searching for a product shows only relevant results on the All Products page.

*/

import { BrowserWrapper } from "../lib/browser";
import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert"


(async (): Promise<void> => {
    // 1. Launch browser
    const browser = new BrowserWrapper();
    try {
        // 2. Navigate to url `http://automationexercise.com`
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);
        await homePage.waitForSliderVisible();
        // 3. Verify that home page is visible successfully
        const expectedHomePageTitle = 'Automation Exercise';
        const actualHomePageTitle = await homePage.getTitle();
        assert.strictEqual(actualHomePageTitle, expectedHomePageTitle, `${expectedHomePageTitle} is expected, but got ${actualHomePageTitle}`);
        // 4. Click on **'Products'** button
        await homePage.header.gotoProducts();
        // 5. Verify user is navigated to **ALL PRODUCTS** page successfully
        const productsPage = new ProductsPage(browser);
        await productsPage.isProductsListVisible();
        const actualProductsPageTitle = await productsPage.getTitle();
        const expectedProductsPageTitle = 'Automation Exercise - All Products';
        assert.strictEqual(actualProductsPageTitle.trim(), expectedProductsPageTitle, `${expectedProductsPageTitle} is expected, but got ${actualProductsPageTitle}`);


        // 6. Enter product name in search input and click search button
        const productName = "Winter Top";
        await productsPage.search(productName);

        // 7. **'SEARCHED PRODUCTS'** is visible
        const expectSearchResultsTitle = "SEARCHED PRODUCTS";
        const actualSearchResultsTitle = await productsPage.getSearchResultsTitle();
        assert.strictEqual(actualSearchResultsTitle, expectSearchResultsTitle, `${expectSearchResultsTitle} is expected, but got ${actualSearchResultsTitle}`);


        // 8. Verify all the products related to search are visible
        const results = await productsPage.getSearchResults();
        assert.ok(results.length == 1, "Only one product should be present on the search results");
        const resultName = results[0].name;
        assert.strictEqual(resultName, productName, `${productName} is expected, but got ${resultName}`);

        console.log(results);



    }
    catch (err) { console.log(err); }
    finally {
        await browser.quit();
    }
})();
