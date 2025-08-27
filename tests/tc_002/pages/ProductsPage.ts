import { Actions, By, WebElement } from "selenium-webdriver";
import { BrowserWrapper } from "../lib/browser";
import { BasePage } from "./common/BasePage";
import { ProductInfo } from "../data/ProductInfo";
import { Driver } from "selenium-webdriver/chrome";

export class ProductsPage extends BasePage {

    constructor(protected readonly browser: BrowserWrapper) { super(browser); }

    private readonly products = ".single-products";
    // relative locator for add to cart
    private readonly addToCart = "div.product-overlay a.add-to-cart";
    private readonly viewProductRelativeLocator = ".choose a";

    private readonly searchField = "#search_product";
    private readonly searchButton = "#submit_search";
    private readonly searchResultsTitle = "h2.title";
    // confirmationg window
    private readonly cartModal = "#cartModal.show";
    private readonly continueShoppingBtn = "#cartModal.show .modal-footer .btn-success";
    private readonly viewCartBtn = "#cartModal .modal-body a";



    public async isProductsListVisible(): Promise<boolean> {
        return await this.browser.isAnyVisible(this.products);
    }
    private async getProduct(index: number): Promise<WebElement> {
        const elt = (await this.getProducts())[index];
        await this.browser.scrollTo(elt);
        return elt;
    }

    // return only visible products
    public async getProducts(): Promise<WebElement[]> {
        await this.isProductsListVisible();
        const elts = await this.browser.findElements(this.products);
        const products = [];
        for (const elt of elts) {
            if (await elt.isDisplayed()) {
                products.push(elt);
            }

        }
        return products;
    }

    public async gotoProductDetails(product: WebElement): Promise<void> {
        await product.findElement(By.css(this.viewProductRelativeLocator)).click();

    }

    public async search(term: string): Promise<void> {
        await this.type(this.searchField, term);
        await this.click(this.searchButton);
    }

    public async getSearchResultsTitle(): Promise<string> {
        const elt = await this.waitVisible(this.searchResultsTitle);
        const text = await elt.getText();
        return text;
    }
    // must be called after getSearchResultsTitle
    public async getSearchResults(): Promise<ProductInfo[]> {
        const elts = await this.getProducts();
        const results: ProductInfo[] = [];
        for (const elt of elts) {
            results.push(await this.getProductInfoFromElement(elt));
        }
        return results;
    }




    // relative selectors for productInfo fields
    private readonly nameSelector = "div p";
    private readonly priceSeletor = "div h2";
    private async getProductInfoFromElement(elt: WebElement): Promise<ProductInfo> {
        const priceValue = (await elt.findElement(By.css(this.priceSeletor)).getText()).split('.')[1].trim();
        let productInfo: ProductInfo = {
            name: (await elt.findElement(By.css(this.nameSelector)).getText()).trim(),
            price: parseFloat(priceValue)
        }
        productInfo.name = productInfo.name;
        return productInfo;

    }
    public async hoverAndAddToCart(index: number): Promise<void> {
        const product = await this.getProduct(index);
        await this.browser.hover(product);
        const elt = await product.findElement(By.css(this.addToCart));

        await elt.click();

    }
    public async continueShopping(): Promise<void> {
        await this.browser.waitVisible(this.cartModal);
        const elt = await this.waitVisible(this.continueShoppingBtn);
        await elt.click();
    }
    public async viewCart(): Promise<void> {
        await this.browser.waitVisible(this.cartModal);
        const elt = await this.waitVisible(this.viewCartBtn);
        await elt.click();
    }

    public async getProductInfo(index: number): Promise<ProductInfo> {
        const elt = await this.getProduct(index);
        return await this.getProductInfoFromElement(elt);
    }


}