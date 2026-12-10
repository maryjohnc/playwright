const {test,expect}= require ("@playwright/test");

test("Clientappspecial Login",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")
    await page.getByRole("button",{name:"Login"}).click()
    await page.locator("#item_4_title_link").click()  //use for loop instead
    await page.getByRole("button",{name:"Add to cart"}).click()
    await page.locator("#shopping_cart_container").click()
    await page.locator(".inventory_item_name").waitFor()
    await expect(page.locator(".inventory_item_name")).toBeVisible()
    await page.getByRole("button",{name:"checkout"}).click()
    await page.getByPlaceholder("First Name").fill("Annmary")
    await page.getByPlaceholder("Last Name").fill("John")
    await page.getByPlaceholder("Zip/Postal Code").fill("686665")
    await page.getByRole("button",{name:"continue"}).click()
    await page.locator(".inventory_item_name").waitFor()
    console.log(await page.locator(".summary_total_label").textContent())
    await expect(page.locator(".summary_total_label")).toBeVisible()
    await page.getByRole("button",{name:"Finish"}).click()
    await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")
    
})