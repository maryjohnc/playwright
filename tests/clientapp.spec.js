const { test,expect } = require("@playwright/test");

test("@web clientapp Login",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()

    await page.waitForLoadState("networkidle")
    await page.locator(".inventory_item_name").first().waitFor()
    console.log(await page.locator(".inventory_item_name").allTextContents())
    const product=page.locator(".inventory_item_name")
    const productName="Sauce Labs Backpack"
    const count=await product.count()
    for(let i=0;i<count;i++)
    {
        if(await product.nth(i).textContent()===productName)
        {
            await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click()
            break
        }
    }
    await page.locator("#shopping_cart_container").click()

    await page.locator(".inventory_item_name").nth(0).waitFor()
    await expect(page.locator(".inventory_item_name").nth(0)).toBeVisible()
    await page.locator("#checkout").click()

    await page.locator("#first-name").fill("Annmary")
    await page.locator("#last-name").fill("John")
    await page.locator("#postal-code").fill("686681")
    await page.locator("#continue").click()

    await page.locator(".inventory_item_name").waitFor()
    console.log(await page.locator(".summary_subtotal_label").textContent())
    await expect(page.locator(".summary_subtotal_label")).toBeVisible()
    await page.locator("#finish").click()
    
    await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!")
})

//to run in debug mode->npx playwright test clientapp.spec.js --debug
//to run in ui mode->npx playwright test --ui