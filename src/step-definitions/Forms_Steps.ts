import { Given, When } from "@cucumber/cucumber"
import { pageFixture } from "../hooks/browserContextFixture";
import { commonUtils } from "../utils/commonUtils";
import { FormPages } from "../pages/Form_Pages";


const CommonUtils = new commonUtils();
let formPage: FormPages;

const url = "https://wishinfinite.com/playground";

Given('User navigate to the wishinfinite form page', async () => {
  //Access url
  await pageFixture.page.goto(url);
  formPage = new FormPages(pageFixture.page);

});

When('User type text input {string}', async function (inputText: string) {
  await CommonUtils.commonInput(formPage.Form_textInput, inputText);
});

When('User type text area {string}', async (textArea: string) => {
  await CommonUtils.commonInput(formPage.Form_textArea, textArea);
});

When('User enter password {string}', async (passwordInput: string) => {
  await CommonUtils.commonInput(formPage.Form_passwordInput, passwordInput);
});

When('User type email {string}', async (emailInput: string) => {
  await CommonUtils.commonInput(formPage.Form_emailInput, emailInput);
});

When('User click on submit form button', async () => {
  await CommonUtils.commonClick(formPage.Form_submit);
});

When('User click on Reset form button', async () => {
  await CommonUtils.commonClick(formPage.Form_reset);
});
