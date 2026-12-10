const {test,expect}=require ("@playwright/test")

test("ExcelDemo",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Table"}).click()
    await page.getByRole("link",{name:"Table Data Download"}).click()
    await Promise.all([
        await page.getByRole("button",{name:"Excel"}).click()
    ])
    
})