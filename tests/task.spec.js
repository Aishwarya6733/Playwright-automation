import { test, expect } from '@playwright/test';

test('Search mobile', async ({ page }) => {

    await page.goto('https://www.amazon.in');

    await page.locator('#twotabsearchtextbox').fill('iPhone 16');
    await page.waitForTimeout(5000);
    await page.locator('#twotabsearchtextbox').press('Enter');
    await page.waitForTimeout(5000);

    await page.waitForSelector('.a-price-whole');

    const price = await page.locator('.a-price-whole').first().textContent();

    console.log(price);
});