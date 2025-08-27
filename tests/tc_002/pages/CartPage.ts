
import { By } from "selenium-webdriver";
import { ProductInfo } from "../data/ProductInfo";
import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./common/BasePage";

export class CartPage extends BasePage {
    constructor(protected readonly browser: BrowserWrapper) { super(browser); }
    private readonly products = ".cart_info table tbody tr";
    //item relative  locators
    private readonly name = ".cart_description a";
    private readonly price = ".cart_price p";
    private readonly quantity = ".cart_quantity button";
    private readonly total = ".cart_total p";
    private readonly delete = ".cart_delete a";
    private readonly checkoutBtn = "a.check_out";

    // checkout Modal
    private readonly checkoutModal = "#checkoutModal.show";
    private readonly loginBtn = "a[href='/login']";
    public async getItems(): Promise<ProductInfo[]> {
        await this.waitVisible(this.products);
        const items = await this.browser.findElements(this.products);
        const products: ProductInfo[] = [];
        for (const item of items) {
            products.push(
                {
                    name: (await item.findElement(By.css(this.name)).getText()).trim(),
                    price: parseFloat((await item.findElement(By.css(this.price)).getText()).split('.')[1]),
                    quantity: parseInt((await item.findElement(By.css(this.quantity)).getText())),
                    total: parseFloat((await item.findElement(By.css(this.total)).getText()).split('.')[1])
                });
        }
        return products;
    }
    public async checkout(): Promise<void> {
        const elt = await this.waitVisible(this.checkoutBtn);
        elt.click();
    }

    public async login(): Promise<void> {
        const modal = await this.waitVisible(this.checkoutModal);
        const btn = await modal.findElement(By.css(this.loginBtn));
        await btn.click();
    }
}




