import{test,expect, chromium} from '@playwright/test'
test("Validate Login Functionality",async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.youtube.com")
})