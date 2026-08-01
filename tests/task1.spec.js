import { test, expect } from '@playwright/test';

test('Search Mobile and select Apple Brand', async ({ page }) => {

    await page.goto('https://www.amazon.in', {
        waitUntil: 'domcontentloaded'
    });

    // Search for mobile
    await page.locator('#twotabsearchtextbox').fill('mobile');
    await page.locator('#twotabsearchtextbox').press('Enter');

    // Wait for search results
    await page.waitForSelector('[data-component-type="s-search-result"]');

    // Wait for Brand section
    await page.waitForSelector('#brandsRefinements', { timeout: 30000 });

    // Expand "See more" if present
    const seeMore = page.locator('text=See more');

    if (await seeMore.count() > 0) {
        await seeMore.first().click().catch(() => {});
    }

    // Find any element containing "Apple" inside Brand section
    const apple = page.locator('#brandsRefinements').locator(':text("Apple")').first();

    await expect(apple).toBeVisible({ timeout: 15000 });

    await apple.scrollIntoViewIfNeeded();
    await apple.click({ force: true });

    // Wait for page refresh
    await page.waitForTimeout(5000);

    // First product
    const firstProduct = page.locator('[data-component-type="s-search-result"]').first();

    await expect(firstProduct).toBeVisible();

    const productName = await firstProduct.locator('h2 span').innerText();

    const productPrice = await firstProduct
        .locator('.a-price-whole')
        .first()
        .innerText();

    console.log("Product Name:", productName);
    console.log("Price: ₹" + productPrice);

});