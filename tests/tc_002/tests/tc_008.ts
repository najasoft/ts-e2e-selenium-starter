/*
# TC_008: Verify All Products and product detail page

## Objective

Verify that the All Products page lists products and that product details are visible on the product detail page.

*/

import { WebElement } from "selenium-webdriver";
import { BrowserWrapper } from "../lib/browser";
import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";
import { ProductDetailsPage } from "../pages/ProductDetailsPage";
import { ProductInfo } from "../data/ProductInfo";

(async (): Promise<void> => {
    // 1. Launch browser
    const browser = new BrowserWrapper();
    try {
        // 2. Navigate to url `http://automationexercise.com`
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);

        // 3. Verify that home page is visible successfully
        await homePage.waitForSliderVisible();
        const actualHomeTitle = await homePage.getTitle();
        const expectedHomeTitle = 'Automation Exercise';
        assert.strictEqual(actualHomeTitle, expectedHomeTitle, `${expectedHomeTitle} is expected, but got ${actualHomeTitle}`)
        // 4. Click on **'Products'** button
        await homePage.header.gotoProducts();
        // 5. Verify user is navigated to **ALL PRODUCTS** page successfully
        const productsPage = new ProductsPage(browser);
        const expectedProductsPageTitle = "Automation Exercise - All Products";
        const actualProductsPageTitle = (await productsPage.getTitle()).trim();
        assert.strictEqual(actualProductsPageTitle, expectedProductsPageTitle, `${expectedProductsPageTitle} is expected, but got ${actualProductsPageTitle}`);

        // 6. The products list is visible
        const productsListIsVisible: boolean = await productsPage.isProductsListVisible();
        assert.ok(productsListIsVisible, 'No product is visible');

        // 7. Click on **'View Product'** of first product
        const product: WebElement = await productsPage.getFirstProduct();
        await productsPage.gotoProductDetails(product);

        // 8. User is landed to product detail page
        const productDetailsPage = new ProductDetailsPage(browser);
        const expectedProductDetailsTitle = "Automation Exercise - Product Details";
        const actualProductDetailsTitle = (await productDetailsPage.getTitle()).trim();
        assert.strictEqual(actualProductDetailsTitle, expectedProductDetailsTitle, `${expectedProductDetailsTitle} is expected, but got ${actualProductDetailsTitle}`);

        // 9. Verify that detail is visible: product name, category, price, availability, condition, brand
        const details: ProductInfo = await productDetailsPage.getProductInfo();
        assert.ok(details.name.length > 0, 'Name is missing');
        assert.ok(details.category.length > 0, 'Category is missing');
        assert.ok(details.availability.length > 0, 'Availability is missing');
        assert.ok(details.brand.length > 0, 'Brand is missing');
        assert.ok(details.condition.length > 0, 'Condition is missing');
        assert.ok(details.price > 0, 'Price is missing');


    }
    catch (err) { console.log(err); }
    finally {
        await browser.quit();
    }

})();