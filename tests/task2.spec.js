import { test, expect } from '@playwright/test';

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
        'Sauce Labs Bike Light'
    ];

    let totalPrice = 0;

    // Add products and calculate total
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

    // Go to Cart
    await page.locator('.shopping_cart_link').click();
    await page.waitForTimeout(2000);

    // Checkout
    await page.locator('#checkout').click();
    await page.waitForTimeout(2000);

    // Fill Checkout Information
    await page.locator('#first-name').fill('Aishwarya');
    await page.waitForTimeout(1000);

    await page.locator('#last-name').fill('G');
    await page.waitForTimeout(1000);

    await page.locator('#postal-code').fill('600001');
    await page.waitForTimeout(1000);

    await page.locator('#continue').click();
    await page.waitForTimeout(5000);

    // Verify Item Total
    const itemTotalText = await page.locator('.summary_subtotal_label').textContent();

    console.log('Checkout Item Total:', itemTotalText);

    const checkoutTotal = parseFloat(
        itemTotalText.replace('Item total: $', '')
    );

    expect(checkoutTotal).toBeCloseTo(totalPrice, 2);

    // Print Tax
    const tax = await page.locator('.summary_tax_label').textContent();
    console.log('Tax:', tax);

    // Print Final Total
    const finalTotal = await page.locator('.summary_total_label').textContent();
    console.log('Final Total:', finalTotal);

    await page.waitForTimeout(5000);

    // Finish Checkout
    await page.locator('#finish').click();
    await page.waitForTimeout(5000);

    // Verify Success
    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');

    console.log('Order placed successfully.');

    // Capture Screenshot
    await page.screenshot({
        path: 'screenshots/order-success.png',
        fullPage: true
    });

    console.log('Screenshot captured successfully.');

    // Wait before closing browser
    await page.waitForTimeout(3000);
});