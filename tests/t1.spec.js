import{test,expect} from "@playwright/test"
test("Validate Login Functionality",async({page})=>{
        await page.goto("https://practicetestautomation.com/practice-test-login/")
        await page.locator('[id="username"]').fill("student")
        await page.locator('[id="password"]').fill("Password123")
        await page.locator('[id="submit"]').click()
        await page.waitForLoadState('load')
        await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")
        await expect(page).toHaveTitle("Logged In Successfully")
        const successMsg = page.locator("p strong");
   await expect(successMsg).toHaveText("Congratulations student. You successfully logged in!");
});