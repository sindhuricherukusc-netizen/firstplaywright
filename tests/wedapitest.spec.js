const {test,expect,request} =require('@playwright/test');
const { config } = require('process');
const Loginpayload = {"userEmail": "anshika@gmail.com", "userPassword": "Iamking@000"};
 const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"67a8dde5c0d3e6622a297cc8"}]};

const productname = 'ZARA COAT 3';
let token;
let orderID;

test.beforeAll(async ({ request }) => {
   // const apiContext = request.newContext();
    const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login", {
        data: Loginpayload
    })
        //console.log(loginResponse.status());


    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
  //  console.log(token);

    const orderresponse = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayLoad,
            headers: {
                'Authorization': token,
                'Content-Type': 'application/json'
            }
        });
        expect(orderresponse.ok()).toBeTruthy();
        const orderResponseJson = await orderresponse.json();
        console.log(orderResponseJson);
 //orderID = orderResponseJson.orders[0];
 //console.log(orderID);
    
});

test.beforeEach(() => {




});


test('Browser context-validating Error login', async ({page}) =>
{

    const Product = page.locator('.card-body');
    page.addInitScript(value => {
        localStorage.setItem('token', value);

    } , token);
       const email =' ';
    await page.goto('https://rahulshettyacademy.com/client');
	console.log(await page.title());
  //  await page.locator('#userEmail').type('anshika@gmail.com');
   // await page.locator('#userPassword').type('Iamking@000');
  //  await page.locator('#login').click();
   //await page.waitForLoadState('networkidle');

 

});


