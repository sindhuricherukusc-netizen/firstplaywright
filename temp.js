const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/client');
  await page.locator('#userEmail').fill('anshikaw@gmail.com');
  await page.locator('#userPassword').fill('Learning@830$3mK3');
  await page.locator("[value='Login']").click();
  await page.waitForLoadState('networkidle');
  console.log('title=', await page.title());
  console.log('cart count=', await page.locator("[routerlink*='cart']").count());
  console.log('orders count=', await page.locator("button[routerlink*='myorders']").count());
  console.log('body snippet=', (await page.locator('body').innerText()).slice(0,2000));
  await browser.close();
})();
