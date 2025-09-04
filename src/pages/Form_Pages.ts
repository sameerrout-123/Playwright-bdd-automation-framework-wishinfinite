import { Locator, Page } from "@playwright/test";
import { pageFixture } from "../hooks/browserContextFixture";

export class FormPages{
    // static Form_textInput(Form_textInput: any, inputText: string) {
    //     throw new Error("Method not implemented.");
    // }

    readonly page: Page;
    readonly Form_textInput: Locator;
    readonly Form_textArea: Locator;
    readonly Form_passwordInput: Locator;
    readonly Form_emailInput: Locator;
    readonly Form_submit: Locator;
    readonly Form_reset: Locator;

    constructor(page:Page){
        this.page = page;
        this.Form_textInput = pageFixture.page.locator("//*[@id='text-input']");
        this.Form_textArea = pageFixture.page.locator("//*[@id='textarea-input']");
        this.Form_passwordInput = pageFixture.page.locator("//*[@id='password-input']");
        this.Form_emailInput = pageFixture.page.locator("//*[@id='email-input']");
        this.Form_submit = pageFixture.page.locator("//*[@id='submit-button']");
        this.Form_reset = pageFixture.page.locator("//*[@id='reset-button']");
    }
}
