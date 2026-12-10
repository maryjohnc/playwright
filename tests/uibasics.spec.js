const {test,expect} = require("@playwright/test");
test.describe.configure({mode:"parallel"})
//older method of writimg a testcase
test("First playwright test", async function () 
{   
})

test("@web browser context playwright test", async({browser})=>{  //here browser is the fixture
    const context=await browser.newContext()
    const page=await context.newPage()//refer to new tab in browser
    await page.goto("https://www.google.com")
    console.log(await page.title())
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    console.log(await page.locator(".error-message-container.error").textContent())
    await expect(page.locator(".error-message-container.error")).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await expect(page.locator(".error-message-container.error")).toContainText("Epic sadface:")
    const username=page.locator("#user-name")
    const login=page.locator("#login-button")
    await username.fill("")//erasing the username field
    await username.fill("standard_user")
    await login.click()
    console.log(await page.locator(".inventory_item_name").first().textContent())
    console.log(await page.locator(".inventory_item_name").nth(1).textContent())
    console.log(await page.locator(".inventory_item_name").last().textContent())
    console.log(await page.locator(".inventory_item_name").allTextContents())
    const product=page.locator(".inventory_item_name")
    const count=await product.count()
    const productName="Sauce Labs Backpack"
    for(let i=0;i<count;i++)
    {
        if(await product.nth(i).textContent()===productName) 
        {
            await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click() //chaining->multiple locators are used
            break
        }
    }
    
})
//toHaveText is the exact match of the error message
//toContainText is the partial match of the error message
//10=="10"-->is true (loose equality)
//10==="10"-->is false (strict equality)

test("page playwright test",async({page})=>{ //here page is the fixture
    await page.goto("https://www.google.com")
    console.log(await page.title())
    await expect(page).toHaveTitle("Google") //Assertions
    
})

test("ui controls",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.locator(".nav-item").nth(1).click()
    await page.locator(".list-group-item").nth(1).click()
    await page.locator("#gridCheck").check()
    expect(await page.locator("#gridCheck").isChecked()).toBeTruthy() //tobeTruthy checks if the checkbox is really checked
    await page.locator(".list-group-item").nth(2).click()
    await page.locator("#inlineRadio1").check()
    await page.locator("#inlineRadio24").check()
    await expect(page.locator("#inlineRadio24")).toBeChecked()
    await page.locator("//a[normalize-space()='Select Input']").click()
    await page.locator("#single-input-field").selectOption("Yellow")
    await expect(page.locator("#single-input-field")).toHaveValue("Yellow")
    await page.locator("//a[normalize-space()='Form Submit']").click()
    await page.locator("#validationCustom01").fill("Annmary")
    await page.locator("#validationCustom02").fill("John")
    await page.locator("#validationCustomUsername").fill("annmaryjohnc")
    await page.locator("#validationCustom03").fill("kochi")
    await page.locator("#validationCustom04").fill("Kerala")
    await page.locator("#validationCustom05").fill("686654")
    await page.locator("#invalidCheck").check()
    await page.locator(".btn.btn-primary").click()
    await expect(page.locator("#message-one")).toHaveText("Form has been submitted successfully!")
    await page.locator(".list-group-item").nth(0).click()
    await page.locator("#single-input-field").fill("hello world")
    await page.locator("#button-one").click()
    await expect(page.locator("#message-one")).toHaveText("Your Message : hello world")
    
})

test("child window and new tab",async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.google.com")
    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        page.evaluate(()=>window.open("https://www.saucedemo.com"))
    ])
    const newTab=await context.newPage()
    await newTab.goto("https://www.github.com")
    console.log("child window and new tab opened successfully")
    
})

//code generated using codegen tool
// npx playwright codegen https://www.saucedemo.com
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('annmary');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('john');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('686653');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});

test("special locators",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Input Form"}).click()
    await page.getByRole("link",{name:"Checkbox Demo"}).click()
    await page.getByLabel("Click on this check box").check()
    await page.getByRole("link",{name:"Radio Buttons Demo"}).click()
    await page.getByLabel("45 to 60").check()
    await page.getByRole("link",{name:"Select Input"}).click()
    await page.getByLabel("Select Color").selectOption("Green")
    await page.getByRole("link",{name:"Form Submit",exact:true}).click() //exact:true is used to distinguish between form submit and ajax form submit
    await page.getByPlaceholder("First name").fill("Annmary")
    await page.getByPlaceholder("Last name").fill("John")
    await page.getByPlaceholder("Username").fill("amj")
    await page.getByPlaceholder("City").fill("Kochi")
    await page.getByPlaceholder("State").fill("Kerala")
    await page.getByPlaceholder("Zip").fill("686681")
    await page.getByLabel("Agree to terms and conditions").check()
    await page.getByRole("button",{name:"Submit form"}).click()
    await expect(page.getByText("Form has been submitted successfully!")).toBeVisible()
    await page.getByRole("link",{name:"Simple Form Demo"}).click()
    await page.getByPlaceholder("Message").fill("Hello world")
    await page.getByRole("button",{name:"Show Message"}).click()
    await expect(page.getByText("Your Message : Hello world")).toBeVisible()
    
})

const year=1997
const month=11
const date=12
test("calendar validation",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    await page.getByRole("link",{name:"Date Pickers"}).click()
    await page.getByRole("link",{name:"Bootstrap Date Picker"}).click()
    await page.locator("#single-input-field").click()
    await page.locator(".datepicker-days th.datepicker-switch").click()
    await page.locator(".datepicker-months th.datepicker-switch").click()
    while(true)
    {
        const currentdecade=await page.locator(".datepicker-years th.datepicker-switch").textContent()
        const startdecade=parseInt(currentdecade.split("-")[0])
        if(year>=startdecade&& year<=startdecade+9){
            break;
        }
        if(year<startdecade){
        await page.locator(".datepicker-years th.prev").click()
        }
        else
        {
            await page.locator(".datepicker-years th.next").click()
        }
    }
    await page.getByText(year.toString(),{exact:true}).click()
    await page.locator(".month").nth(month-1).click()
    await page.getByText(date.toString(),{exact:true}).click()
    
})