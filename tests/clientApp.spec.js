const {test,expect} =require('@playwright/test');
const { config } = require('process');

//test.describe.configure({mode:'parallel'});//all test run in parallel insteaad sequal
test('Browser context-validating Error login', async ({page}) =>
{
	
    const Product = page.locator('.card-body');
    await page.goto('https://rahulshettyacademy.com/client');
	console.log(await page.title());
    await page.locator('#userEmail').type('anshika@gmail.com');
    await page.locator('#userPassword').type('Iamking@000');
    await page.locator('#login').click();
   //await page.waitForLoadState('networkidle');
   await page.locator('.card-body').first().waitFor();
    const title = await page.locator('.card-body').allTextContents();
    console.log(title);
    productCount = await Product.count();
    console.log(productCount);
    for(let i=0;i<productCount;i++)
    {}
  

});
test('UI content  ', async ({page}) =>
{
	const emailid ='anshika@gmail.com';
    const productname = 'ZARA COAT 3';
    const Product = page.locator('.card-body');
    await page.goto('https://rahulshettyacademy.com/client');
	console.log(await page.title());
    await page.locator('#userEmail').type(emailid);
    await page.locator('#userPassword').type('Iamking@000');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body').first().waitFor();
    const title = await page.locator('.card-body').allTextContents();
    console.log(title);
    const productCount = await Product.count();
    console.log(productCount);
    for(let i=0;i<productCount;i++)
    {
        if(await Product.nth(i).locator('b').textContent() === productname)
        {
            await Product.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }
    await page.locator('[routerlink*="cart"]').click();
    await page.locator('div li').first().waitFor();
    const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(bool).toBeTruthy();
   await page.locator('text=Checkout').click();
   await page.locator('[placeholder*="Country"]').type('ind',{delay:100});
   const dropdown = page.locator('.ta-results');
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator('button').count();
    for(let i=0;i<optionsCount;i++)
    {
        let dropdownOption = await dropdown.locator('button').nth(i).textContent();
        if(dropdownOption.trim() === "India")
        {
            await dropdown.locator('button').nth(i).click();
            break;
        }
    }
     expect(page.locator('.user__name [type="text"]').first()).toHaveText(emailid);
   await page.locator('.action__submit').click();
   await expect(page.locator('.hero-primary')).toHaveText('Thankyou for the order.');
   const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
   console.log(orderId);

   await page.locator('button[routerlink*="myorders"]').click();
   await page.locator('tbody').waitFor();
   const rows = await page.locator('tbody tr');
    for(let i=0;i<await rows.count();i++)
    {
        let rowOrderId = await rows.nth(i).locator('th').textContent();
        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator('button').first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator('.col-text').textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    await page.pause();
   
  await page.pause();

});