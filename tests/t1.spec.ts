import{test,expect} from"@playwright/test"
test("validate the Login Functionality",async({browser})=>{
const Context=await browser.newContext();
const Page= await Context.newPage();
await Page.goto("https://www.amazon.com/")
})