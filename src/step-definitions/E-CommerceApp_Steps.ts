import { Given, When, Then } from "@cucumber/cucumber"
import { pageFixture } from "../hooks/browserContextFixture";
import { commonUtils } from "../utils/commonUtils";
import { ECommerceApp } from "../pages/E-CommerceApp_Pages";
import { expect } from "@playwright/test";

const CommonUtils = new commonUtils();
let eCommerceApp: ECommerceApp;

const url = "https://wishinfinite.com/playground";

Given('User navigate to the wishinfinite page', async () => {
    //Access url
    await pageFixture.page.goto(url);
    eCommerceApp = new ECommerceApp(pageFixture.page);
});


Given('User click on E-Commerce App', async () => {
    await CommonUtils.commonClick(eCommerceApp.ECommerce_button);
});


When('User enter a username {string}', async (userName: string) => {
    await CommonUtils.commonInput(eCommerceApp.Ecommerce_username, userName);
});


When('User enter a password {string}', async (password: string) => {
    await CommonUtils.commonInput(eCommerceApp.Ecommerce_password, password);
});


When('User click on login button', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_loginButton);
});


Then('User should be presented with message {string}', async (text: string) => {
    await expect(eCommerceApp.Ecommerce_text).toHaveText(text);
});


Then('User place order for product1 an product2', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_orderNow1);
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_orderNow2);
});


Then('User click on View Orders', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_viewOrders);
});


Then('Verify Order status is complete for both the product', async () => {
    await expect(eCommerceApp.Ecommerce_orderStatus1).toHaveText('Completed');
    await expect(eCommerceApp.Ecommerce_orderStatus2).toHaveText('Completed');
});


Then('User navigate to the Product Management section', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_productManagement);
});


Then('User click on Add Product button', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_addProduct);
});


Then('User enter Title {string}', async (prodTitle: string) => {
    await CommonUtils.commonInput(eCommerceApp.Ecommerce_addProductTitle, prodTitle);
});


Then('User enter Desciption {string}', async (prodDescription: string) => {
    await CommonUtils.commonInput(eCommerceApp.Ecommerce_addProductDescription, prodDescription);
});


Then('User enter Price {int}', async (prodPrice: number) => {
    await CommonUtils.commonInput(eCommerceApp.Ecommerce_addProductPrice, prodPrice.toString());
});


Then('User enter Stock {int}', async (prodStock: number) => {
    await CommonUtils.commonInput(eCommerceApp.Ecommerce_addProductStock, prodStock.toString());
});


Then('User enter Category {string}', async (prodCategory: string) => {
    await CommonUtils.commonInput(eCommerceApp.Ecommerce_addProductCategory, prodCategory.toString());
});


Then('User click on Create button', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_addProductCreate);
});


Then('Verify the product should added in Product Management section', async () => {
    await expect(eCommerceApp.Ecommerce_addProduct4).toHaveText('Test Product 4');
});


Then('User click on Edit button', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_editProduct1);
});


Then('User Update the Product stock to {int}', async (editProdStock: number) => {
    await CommonUtils.commonInput(eCommerceApp.Ecommerce_editProductStock, editProdStock.toString());
});


Then('User click on Update button', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_editProductUpdate);
});


Then('User click on the delete button and click on OK', async () => {
    await CommonUtils.commonClick(eCommerceApp.Ecommerce_deleteProduct);

    await pageFixture.page.waitForTimeout(5000);
    pageFixture.page.on('dialog', async dialog => {
        await dialog.accept();
    })
});