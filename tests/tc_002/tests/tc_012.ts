/*
# TC_012: Add products to cart

## Objective

Verify that multiple products can be added to the cart and that prices, quantities, and totals are correct.

*/

import { ProductInfo } from "../data/ProductInfo";
import { BrowserWrapper } from "../lib/browser";
import { CartPage } from "../pages/CartPage";
import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";

(async (): Promise<void> => {
    // 1. Launch browser
    const browser = new BrowserWrapper();
    try {

        // 2. Navigate to URL http://automationexercise.com
        await browser.goto(config.baseUrl);
        const homePage = new HomePage(browser);
        await homePage.waitForSliderVisible();
        // 3. Click 'Products'
        await homePage.header.gotoProducts();
        const productsPage = new ProductsPage(browser);
        await productsPage.isProductsListVisible();
        // 4. Hover the first product and click 'Add to Cart'
        const firstProduct: ProductInfo = await productsPage.getProductInfo(0);
        await productsPage.hoverAndAddToCart(0);
        // 5. Click 'Continue Shopping'
        await productsPage.continueShopping();

        // 6. Hover the second product and click 'Add to Cart'
        const secondProduct: ProductInfo = await productsPage.getProductInfo(1);
        await productsPage.hoverAndAddToCart(1);
        // 7. Click 'View Cart'
        await productsPage.viewCart();
        // 8. Verify both products are added to the cart
        const cartPage = new CartPage(browser);
        const actualTitle = (await cartPage.getTitle()).trim();
        const expectedTitle = "Automation Exercise - Checkout";
        assert.strictEqual(actualTitle, expectedTitle, `${expectedTitle} is expected, but got ${actualTitle}`);
        const items = await cartPage.getItems();
        const expectedFirstProductName = firstProduct.name;
        const expectedSecondProductName = secondProduct.name;
        const actualFirstProductName = items[0].name;
        const actualSecondProductName = items[1].name;
        assert.strictEqual(actualFirstProductName, expectedFirstProductName, `${expectedFirstProductName} product name is expected for the first product, but got ${actualFirstProductName}`);
        assert.strictEqual(actualSecondProductName, expectedSecondProductName, `${expectedSecondProductName} product name is expected for the second product, but got ${actualSecondProductName}`);

        // 9. Verify prices, quantities, and totals
        const expectedFirstProductPrice = firstProduct.price;
        const actualFirstProductPrice = items[0].price;
        const expectedSecondProductPrice = secondProduct.price;
        const actualSecondProductPrice = items[1].price;
        assert.strictEqual(actualFirstProductPrice, expectedFirstProductPrice, `${expectedFirstProductPrice} price of the first product is expected, but got ${actualFirstProductPrice}`);
        assert.strictEqual(actualSecondProductPrice, expectedSecondProductPrice, `${expectedSecondProductPrice} price of the second product is expected, but got ${actualSecondProductPrice}`);

        // Quantity should be 1
        assert.ok(items[0].quantity === 1, `The quantity of the first product should be 1, but got ${items[0].quantity}`);
        assert.ok(items[1].quantity === 1, `The quantity of the second product should be 1, but got ${items[1].quantity}`);
        // Total should equal price × quantity
        assert.ok((items[0].price! * items[0].quantity) === items[0].total, `The total should equal price × quantity for the first product`);
        assert.ok((items[1].quantity * items[1].price!) === items[1].total, `The total should equal price × quantity for the second product`);
        // The number of items in the cart should be 2
        assert.ok(items.length === 2, `The number of items in the cart should be 2, but got ${items.length}`)

    }
    catch (err) { console.log(err) }

    finally {
        await browser.quit();
    }
})();
