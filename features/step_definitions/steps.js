const assert = require('assert')
const { Given, When, Then } = require('@cucumber/cucumber')
const { chromium } = require('@playwright/test')
const { POManager } = require('../../pageobjects/POManagar');
const testData = require('../../utils/Placeordertestdata.json');

Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions

    //js file- Login js, DashboardPage
    const products = this.page.locator(".card-body");
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testData.username, testData.password);




});


When('Add {string} to Cart', { timeout: 100 * 1000 }, async function (productName) {
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();
});



Then('Verify {string} is display in the Cart', { timeout: 100 * 1000 }, async function (productName) {

    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});



When('valid details and place the order', { timeout: 100 * 1000 }, async function () {

    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});


Then('Verify the order in present in the OrderHistory', async function () {
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(String(this.orderId).includes(await ordersHistoryPage.getOrderId())).toBeTruthy();




});
Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
    const username = this.page.locator('#username');
    const SignInButton = this.page.locator('#signInBtn');

    // Write code here that turns the phrase above into concrete actions
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    await username.type(username);
    await page.locator("[type='password']").type(password);
    await signIn.click();
});



Then('Verify Error message is displayed', async function () {
    // Write code here that turns the phrase above into concrete actions
    console.log(await this.page.locator("'[style*=block]'").textContent());
    await expect(this.page.locator("'[style*=block]'")).toContainText('Incorrect');
});

