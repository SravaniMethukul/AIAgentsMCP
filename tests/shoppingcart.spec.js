const { test, expect } = require('@playwright/test');

test('login, add iPhone to cart and verify at checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/', { waitUntil: 'domcontentloaded' });

  // single selector locators
  const username = page.locator('#username');
  const password = page.locator('#password');
  const terms = page.locator('input[type="checkbox"]');
  const signIn = page.locator('input[type="submit"]');

  await username.fill('rahulshettyacademy');
  await password.fill('learning');
  // agree to terms if present then sign in
  if (await terms.count() > 0) {
    await terms.check();
  }
  await signIn.click();

  // wait for product listing
  await page.waitForLoadState('networkidle');

  // single selector for product cards
  const products = page.locator('.card');
  const count = await products.count();
  let added = false;
  for (let i = 0; i < count; i++) {
    const title = await products.nth(i).locator('h4').textContent();
    if (title && title.toLowerCase().includes('iphone')) {
      await products.nth(i).locator('button').click();
      added = true;
      break;
    }
  }
  expect(added).toBeTruthy();

  // navigate to checkout using one selector
  const checkout = page.locator('a:has-text("Checkout")');
  if (await checkout.count() > 0) {
    await checkout.click();
  } else {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/cart');
  }

  await page.waitForLoadState('networkidle');

  // single selector to assert product in cart
  const cartContains = await page.locator('text=iphone').count();
  expect(cartContains).toBeGreaterThan(0);

  const checkout2 = page.locator('button:has-text(" Checkout ")');
  await checkout2.click();

  // select country using single ID selector
  const countryInput = page.locator('#country');
  await countryInput.fill('India');
  // wait for suggestions dropdown to appear, pause briefly, then confirm selection
  const suggestions = page.locator('.suggestions, .ui-menu, .ui-menu-item');
  if (await suggestions.count() > 0) {
    await suggestions.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(1200);
  } else {
    await page.waitForTimeout(800);
  }
  await countryInput.press('Enter').catch(() => {});
  await suggestions.first().waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});

  // agree terms on place order page and proceed
  const finalTerms = page.locator('input[type="checkbox"]');
  const finalCheckboxLabel = page.locator('label[for="checkbox2"]');
  if (await finalCheckboxLabel.count() > 0) {
    await finalCheckboxLabel.click();
  } else if (await finalTerms.count() > 0) {
    await finalTerms.last().click({ force: true });
  }
  const finalProceed = page.locator('input[value="Purchase"]');
  await finalProceed.click();

  // assert order confirmation
  await page.waitForLoadState('networkidle');
  const confirmation = page.locator('text=/Thank you!/i');
  expect(await confirmation.count()).toBeGreaterThan(0);
});
