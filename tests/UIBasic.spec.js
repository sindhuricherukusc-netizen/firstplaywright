const {test,expect} =require('@playwright/test');
const { config } = require('process');


test('Playwrighttest', async ({browser}) =>
{
	
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator('#username');
    const SignInButton = page.locator('#signInBtn');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
	console.log(await page.title());
    await username.type('rahulshetty');
    await page.locator('[type="password"]').type('Learning@830$3mK2');
    await SignInButton.click();
    console.log(await page.locator('[style*="block"]').textContent());
    await expect(page.locator('[style*="block"]')).toContainText('Incorrect');
    username.fill('');
    await username.fill('rahulshettyacademy');
    await SignInButton.click();
    
    //await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/');
    const cardTitles = page.locator('.card-body a');
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    //await expect(cardTitles).toHaveCount(4);
    //const allTitles = await cardTitles.allTextContents();
    //console.log(allTitles);

});
test('page Playwrighttest', async ({ page}) =>
{
    await page.goto('https://google.com');
	
    await expect (page).toHaveTitle('Google');
    //expect(await page.title()).toBe('Google');
});

test('UI Basic', async ({ page}) =>
{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const username = page.locator('#username');
    const SignInButton = page.locator('#signInBtn');
    const dropdown = page.locator('select.form-control');
    const documentLink = page.locator('[href*="documents-request"]');
    await dropdown.selectOption('consult');
    await page.locator('.radiotextsty').last().click();
    await page.locator('#okayBtn').click();
      console.log(await page.locator('.radiotextsty').last().isChecked());
    await expect(page.locator('.radiotextsty').last()).toBeChecked();
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
     expect( await page.locator('#terms').isChecked()).toBeFalsy();
  await expect(documentLink).toHaveAttribute('class','blinkingText');
  

   // await page.pause();
});
test('child window handling', async ({browser}) =>
{
	
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const username = page.locator('#username');
    const documentLink = page.locator('[href*="documents-request"]');
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),//new page event is fired when new tab is fullfilled or pendong or rejected.
        documentLink.click()
    ])//wait for new tab to open
    const text = await newPage.locator('.red').textContent();
    const email = text.split('@')[1].split(' ')[0];
    //console.log(email);
    await username.fill(email);
    await page.pause();
    console.log(await page.locator('#username').inputValue());

});