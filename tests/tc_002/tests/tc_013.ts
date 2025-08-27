/*
# TC_013: Verify Product Quantity in Cart

## Objective

Verify that the selected quantity of a product is correctly reflected in the cart.
*/

import { ProductInfo } from "../data/ProductInfo";
import { BrowserWrapper } from "../lib/browser";
import { CartPage } from "../pages/CartPage";
import { HomePage } from "../pages/HomePage";
import { ProductDetailsPage } from "../pages/ProductDetailsPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";

(async (): Promise<void> => {
    // 1. Launch browser
    const browser = new BrowserWrapper();
    try {
        // 2. Navigate to URL`http://automationexercise.com`
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);
        await homePage.waitForSliderVisible();

        // 3. Click ** 'View Product' ** for any product on the home page
        await homePage.viewFirstProduct();

        // 4. Verify the product details page is displayed
        const productDetailsPage = new ProductDetailsPage(browser);
        const actualProductDetailsPageTitle = await productDetailsPage.getTitle();
        const expectedProductDetailsPageTitle = "Automation Exercise - Product Details";
        assert.strictEqual(actualProductDetailsPageTitle, expectedProductDetailsPageTitle, `${expectedProductDetailsPageTitle} is expected, but got ${actualProductDetailsPageTitle}`)
        // 5. Increase the quantity to 4
        await productDetailsPage.incrementQuantity(3);
        // 6. Click ** 'Add to cart' ** button
        await productDetailsPage.addToCart();
        await productDetailsPage.viewCart();
        // 7. Click ** 'View Cart' ** button
        const cartPage = new CartPage(browser);
        const actualTitle = await cartPage.getTitle();
        const expectedTitle = "Automation Exercise - Checkout";
        assert.strictEqual(actualTitle, expectedTitle, `${expectedTitle} is expected, but got ${actualTitle}`);


        // 8. Verify that the product is displayed on the cart page with quantity 4
        const items = await cartPage.getItems();
        assert.ok(items.length === 1, `Expected exactly one item, got ${items.length}`);
        const item: ProductInfo = items[0];
        assert.ok(item.quantity === 4, "quantity should be equal to 4");



    }
    catch (err) { console.log(err) }
    finally {
        await browser.quit();
    }
})();