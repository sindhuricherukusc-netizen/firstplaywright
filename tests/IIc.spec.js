import { test, expect } from '@playwright/test';
 
test('Playwright Special locators', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel('check me out if you Love IceCreams!').check();
    //await expect(page.getByLabel('check me out if you Love IceCreams!')).toBeChecked();
    await page.getByLabel('Employed').check();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').type('abc123');
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByText('Success! The Form has been submitted successfully!.').waitFor();
    await page.getByRole('link', { name: 'shop' }).click();
    await page.locator('app-card').filter({ hasText: 'Nokia Edge' }).getByRole('button').click();
    
    
    
    
    //await page.getByLabel('check me out if you Love IceCreams!').uncheck();
    //await expect(page.getByLabel('check me out if you Love IceCreams!')).not.toBeChecked();
    //
    // await page.getByRole('combobox').selectOption('option2');
    //await expect(page.getByRole('combobox')).toHaveValue('option2');
    //await page.getByPlaceholder('Enter Your Name').type('anshika');
    //await expect(page.getByPlaceholder('Enter Your Name')).toHaveValue('anshika');
    //await page.getByText('Submit').click();
   // await expect(page.getByText('anshika')).toBeVisible();






});