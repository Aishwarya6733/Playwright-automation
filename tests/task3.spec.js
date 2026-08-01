import { test, expect } from '@playwright/test';

test.setTimeout(60000);

test('Swag Labs Checkout using Partial Array', async ({ page }) => {

    // Open Swag Labs
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.waitForTimeout(1000);

    await page.locator('#password').fill('secret_sauce');
    await page.waitForTimeout(1000);

    await page.locator('#login-button').click();
    await page.waitForTimeout(3000);

    // Products to purchase (Partial Array)
    const products = [
        'Sauce Labs Backpack',
        'Sauce Labs Onesie'
    ];

    let totalPrice = 0;

    const inventoryItems = page.locator('.inventory_item');
    const count = await inventoryItems.count();

    for (let i = 0; i < count; i++) {

        const item = inventoryItems.nth(i);

        const productName = await item.locator('.inventory_item_name').textContent();

        if (products.some(product => productName.includes(product))) {

            const priceText = await item.locator('.inventory_item_price').textContent();
            const price = parseFloat(priceText.replace('$', ''));

            totalPrice += price;

            await item.locator('button').click();
            await page.waitForTimeout(2000);
        }
    }

    console.log(`Selected Products Total = $${totalPrice.toFixed(2)}`);

    // Cart
    await page.locator('.shopping_cart_link').click();
    await page.waitForTimeout(2000);

    // Checkout
    await page.locator('#checkout').click();
    await page.waitForTimeout(2000);

    // Fill Details
    await page.locator('#first-name').fill('Aishwarya');
    await page.waitForTimeout(1000);

    await page.locator('#last-name').fill('G');
    await page.waitForTimeout(1000);

    await page.locator('#postal-code').fill('600001');
    await page.waitForTimeout(1000);

    await page.locator('#continue').click();
    await page.waitForTimeout(3000);

    // Verify Item Total
    const itemTotalText = await page.locator('.summary_subtotal_label').textContent();
    console.log('Checkout Item Total:', itemTotalText);

    const checkoutTotal = parseFloat(
        itemTotalText.replace('Item total: $', '')
    );

    expect(checkoutTotal).toBeCloseTo(totalPrice, 2);

    // Print Tax & Total
    console.log(await page.locator('.summary_tax_label').textContent());
    console.log(await page.locator('.summary_total_label').textContent());

    await page.waitForTimeout(3000);

    // Finish Order
    await page.locator('#finish').click();

    // Wait for Success Page
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    await page.waitForTimeout(2000);

    // Capture Screenshot
    await page.screenshot({
        path: 'screenshots/order1-success.png',
        fullPage: true
    });

    console.log('Screenshot captured successfully.');

    await page.waitForTimeout(3000);
});