import { Locator, Page } from "@playwright/test";
import { pageFixture } from "../hooks/browserContextFixture";

export class ECommerceApp{
    // static Form_textInput(Form_textInput: any, inputText: string) {
    //     throw new Error("Method not implemented.");
    // }

    readonly page: Page;
    readonly ECommerce_button: Locator;
    readonly Ecommerce_username: Locator;
    readonly Ecommerce_password: Locator;
    readonly Ecommerce_loginButton: Locator;
    readonly Ecommerce_text: Locator;
    readonly Ecommerce_orderNow1: Locator;
    readonly Ecommerce_orderNow2: Locator;
    readonly Ecommerce_viewOrders: Locator;
    readonly Ecommerce_orderStatus1: Locator;
    readonly Ecommerce_orderStatus2: Locator;
    readonly Ecommerce_productManagement: Locator;
    readonly Ecommerce_addProduct: Locator;
    readonly Ecommerce_addProductTitle: Locator;
    readonly Ecommerce_addProductDescription: Locator;
    readonly Ecommerce_addProductPrice: Locator;
    readonly Ecommerce_addProductStock: Locator;
    readonly Ecommerce_addProductCategory: Locator;
    readonly Ecommerce_addProductCreate: Locator;
    readonly Ecommerce_addProduct4: Locator;
    readonly Ecommerce_editProduct1: Locator;
    readonly Ecommerce_editProductStock: Locator;
    readonly Ecommerce_editProductUpdate: Locator;
    readonly Ecommerce_deleteProduct: Locator;
    

    constructor(page:Page){
        this.page = page;
        this.ECommerce_button = pageFixture.page.locator("//*[@data-testid='category-ecommerce']");
        this.Ecommerce_username = pageFixture.page.locator("//*[@data-testid='username-input']");
        this.Ecommerce_password = pageFixture.page.locator("//*[@data-testid='password-input']");
        this.Ecommerce_loginButton = pageFixture.page.locator("//*[@data-testid='login-button']");
        this.Ecommerce_text = pageFixture.page.locator("(//h2[text() = 'E-Commerce App'])[2]");
        this.Ecommerce_orderNow1 = pageFixture.page.locator("//*[@data-testid='order-button-1']");
        this.Ecommerce_orderNow2 = pageFixture.page.locator("//*[@data-testid='order-button-2']");
        this.Ecommerce_viewOrders = pageFixture.page.locator("//a[text() = 'View Orders']");
        this.Ecommerce_orderStatus1 = pageFixture.page.locator("(//span[text() = 'Completed'])[1]");
        this.Ecommerce_orderStatus2 = pageFixture.page.locator("(//span[text() = 'Completed'])[2]");
        this.Ecommerce_productManagement = pageFixture.page.locator("//a[text() = 'Product Management']");
        this.Ecommerce_addProduct = pageFixture.page.locator("//*[@data-testid='add-product-button']");
        this.Ecommerce_addProductTitle = pageFixture.page.locator("//*[@data-testid='product-title-input']");
        this.Ecommerce_addProductDescription = pageFixture.page.locator("//*[@data-testid='product-description-input']");
        this.Ecommerce_addProductPrice = pageFixture.page.locator("//*[@data-testid='product-price-input']");
        this.Ecommerce_addProductStock = pageFixture.page.locator("//*[@data-testid='product-stock-input']");
        this.Ecommerce_addProductCategory = pageFixture.page.locator("//*[@data-testid='product-category-input']");
        this.Ecommerce_addProductCreate = pageFixture.page.locator("//*[@data-testid='submit-product-button']");
        this.Ecommerce_addProduct4 = pageFixture.page.locator("(//*[@data-testid='product-title-4'])[1]");
        this.Ecommerce_editProduct1 = pageFixture.page.locator("//*[@data-testid='edit-button-1']");
        this.Ecommerce_editProductStock = pageFixture.page.locator("//*[@data-testid='product-stock-input']");
        this.Ecommerce_editProductUpdate = pageFixture.page.locator("//*[@data-testid='submit-product-button']");
        this.Ecommerce_deleteProduct = pageFixture.page.locator("//*[@data-testid='delete-button-1']");
    }
}
