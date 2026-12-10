const { test, expect } = require("@playwright/test");

test("Popup validations",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await expect(page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await expect(page.locator(".error-message-container.error")).toBeVisible()
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Alerts and Modals"}).click()
    await page.getByRole("link",{name:"Javascript Alert"}).click()
    page.on("dialog",async dialog=>{
        //await page.waitForTimeout(3000)
        //await dialog.accept()  
        await dialog.dismiss()  //for cancel button
    })
    await page.locator(".btn.btn-warning").click()
    
    
    await page.getByRole("link",{name:"Others"}).hover()
    await page.goto("https://demoqa.com/frames")
    const framepage=page.frameLocator("#frame1")
    console.log(await framepage.locator("#sampleHeading").textContent())
    await expect(framepage.locator("#sampleHeading")).toHaveText("This is a sample page")

    
})

test("Prompt dialog box",async ({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Alerts and Modals"}).click()
    await page.getByRole("link",{name:"Javascript Alert"}).click()
    await page.getByRole("button",{name:"Click for Prompt Box"}).click()
    page.on("dialog",async dialog=>{
        console.log(dialog.message())
        await dialog.accept("Hello Ann")
    })
    await page.getByRole("button",{name:"Click for Prompt Box"}).click()
    
})

//screenshot
test("Screenshot",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await expect (page.locator(".error-message-container.error")).toBeHidden()
    await page.locator("#login-button").click()
    await page.locator(".error-message-container.error").screenshot({path:"error.png"})//screenshot of particular element
    await expect (page.locator(".error-message-container.error")).toBeVisible()
    await page.screenshot({path:"error1.png"}) //screenshot of page
})

//image based comparison
test("Visual comparison",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    expect(await page.screenshot()).toMatchSnapshot("saucedemo.png")

})