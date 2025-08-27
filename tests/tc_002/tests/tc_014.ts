import { UserData, userData3 } from "../data/UserData";
import { BrowserWrapper } from "../lib/browser";
import { CartPage } from "../pages/CartPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";
import { config } from "../utils/config";
import { strict as assert } from "node:assert";


/*
# TC_014: Place Order — Register During Checkout

## Objective

Place an order by registering during checkout.

*/
(async (): Promise<void> => {
    // 1. Launch the browser.
    const browser = new BrowserWrapper();
    try {
        // 2. Navigate to the URL`http://automationexercise.com`.
        await browser.goto(config.baseUrl);
        const homePage = await new HomePage(browser)
        await homePage.waitForSliderVisible();

        // 3. Add products to the cart.
        await homePage.header.gotoProducts();
        const productsPage = new ProductsPage(browser);
        const productsTitle = await productsPage.getTitle();
        await productsPage.hoverAndAddToCart(2);
        await productsPage.continueShopping();
        await productsPage.hoverAndAddToCart(5);
        await productsPage.continueShopping();
        await productsPage.hoverAndAddToCart(7);
        await productsPage.continueShopping();

        // 4. Click the ** 'Cart' ** button.
        await productsPage.header.gotoCart();
        // 5. Verify the Cart page is displayed.
        const cartPage = new CartPage(browser);
        const cartTitle = await cartPage.getTitle();
        const expectedCartTitle = "Automation Exercise - Checkout";
        assert.strictEqual(cartTitle, expectedCartTitle, `${expectedCartTitle} is expected, got ${cartTitle}`);

        // 6. Click ** 'Proceed To Checkout' **.
        await cartPage.checkout();

        // 7. Click the ** 'Register / Login' ** button.
        await cartPage.login();

        // 8. Fill in all required details in Signup and create the account.
        const loginPage = new LoginPage(browser);
        const headerLoginText = await loginPage.getHeaderText();
        const user: UserData = userData3;
        await loginPage.signup(userData3.name, userData3.email);

        // 9. Verify ** 'ACCOUNT CREATED!' ** and click the ** 'Continue' ** button.
        // 10. Verify ** 'Logged in as username' ** at the top.
        // 11. Click the ** 'Cart' ** button.
        // 12. Click the ** 'Proceed To Checkout' ** button.
        // 13. Verify Address Details and Review Your Order.
        // 14. Enter a description in the comment text area and click ** 'Place Order' **.
        // 15. Enter payment details: Name on Card, Card Number, CVC, Expiration date.
        // 16. Click the ** 'Pay and Confirm Order' ** button.
        // 17. Verify the success message ** 'Your order has been placed successfully!' **.
        // 18. Click the ** 'Delete Account' ** button.
        // 19. Verify ** 'ACCOUNT DELETED!' ** and click the ** 'Continue' ** button.

    }
    catch (err) { console.log(err); }
    finally { }

})();