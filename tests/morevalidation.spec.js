const  {test,expect } = require('@playwright/test')





test('pop validation', async ({ page }) => {
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
   //await page.goto('https://google.com');
   // page.on('dialog', dialog => dialog.accept());
   // await page.goBack();
   // await page.goForward();

    await expect(page.locator('#displayed-text ')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text ')).toBeHidden();
   
    page.on('dialog', dialog => dialog.accept());

    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();
    const framepage = page.frameLocator('#courses-iframe')
    await framepage.locator('li a[href*="mentorship"]:visible').click();
    const textCheck =await framepage.locator('.text h2').textContent();
    console.log(textCheck.split(' ')[1]);






    //await page.locator('#name').type('anshika');
    //await page.locator('#alertbtn').click();
  










})

test('pop validation second', async ({ page }) => {
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
   //await page.goto('https://google.com');
   // page.on('dialog', dialog => dialog.accept());
   // await page.goBack();
   // await page.goForward();

    await expect(page.locator('#displayed-text ')).toBeVisible();
   await page.locator('#displayed-text ').screenshot({path:'element.png'});
    await page.locator('#hide-textbox').click();
    await page.screenshot({path:'screenshot.png'});
    
    await expect(page.locator('#displayed-text ')).toBeHidden();
   



 });

 test.only('visiual validation', async ({ page }) => {
    await page.goto("https://flightaware.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

 })