import {test,expect} from '@playwright/test';
test("Validate Test case 1:Positive Login test", async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator('[id="username"]').fill("student")
    await page.locator('[id="password"]').fill("incorrectPassword")
    await page.locator('[id="submit"]').click()
    await page.waitForLoadState('load')
    const error = page.locator('#error');
  await expect(error).toBeVisible();
  await expect(error).toHaveText('Your password is invalid!');
})
