import { By, Key, WebElement } from "selenium-webdriver";
import { ProductInfo } from "../data/ProductInfo";
import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./common/BasePage";

export class ProductDetailsPage extends BasePage {
    constructor(protected readonly browser: BrowserWrapper) {
        super(browser);
    }

    private readonly productInfo = ".product-information";
    // relative selectors for productInfo fields
    private readonly nameSelector = "h2";
    private readonly infosSelector = "p";
    private readonly priceSeletor = "span > span";
    private readonly quantitySelector = "#quantity";
    private readonly addToCartSelector = "button.cart";
    // Modal
    private readonly cartModal = "#cartModal.show";
    private readonly continueShoppingBtn = "#cartModal.show .modal-footer .btn-success";
    private readonly viewCartBtn = "#cartModal .modal-body a";


    public async getProductInfo(): Promise<ProductInfo> {
        const elt: WebElement = await this.waitVisible(this.productInfo);
        const infos = await elt.findElements(By.css(this.infosSelector));
        const priceValue = (await elt.findElement(By.css(this.priceSeletor)).getText()).split('.')[1].trim();
        let productInfo: ProductInfo = {
            name: (await elt.findElement(By.css(this.nameSelector)).getText()).trim(),
            category: (await infos[0].getText()).split(':')[1].trim(),
            availability: (await infos[1].getText()).split(':')[1].trim(),
            condition: (await infos[2].getText()).split(':')[1].trim(),
            brand: (await infos[3].getText()).split(':')[1].trim(),
            price: parseFloat(priceValue)

        }
        productInfo.name = productInfo.name;
        return productInfo;

    }
    public async incrementQuantity(amount: number): Promise<void> {
        const quantity = await this.waitVisible(this.quantitySelector);
        await this.browser.scrollTo(quantity);
        for (let i = 0; i < amount; i++) {
            await quantity.click();
            await this.type(this.quantitySelector, Key.ARROW_UP);
        }

    }

    public async addToCart(): Promise<void> {
        const elt = await this.waitVisible(this.addToCartSelector);
        elt.click();

    }
    public async viewCart(): Promise<void> {
        await this.browser.waitVisible(this.cartModal);
        const elt = await this.waitVisible(this.viewCartBtn);
        await elt.click();
    }
}