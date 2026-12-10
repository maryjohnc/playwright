const {test,expect}=require("@playwright/test")
const Pomanager = require("../pages/pomanager")
const { customtest, customizedtest } = require("../utils/testdata")
const testdata=JSON.parse(JSON.stringify(require("../utils/placeOrderTestData.json"))) //importing json file and converting json to string
/*const Login = require("../pages/Login")
const Dashboard = require("../pages/Dashboard")
const Cart = require("../pages/Cart")
const ShippingDetails = require("../pages/ShippingDetails")
const Summary = require("../pages/Summary")*/
for(let data of testdata)
{

test(`End-to-end testing of shopping cart application using page object model for ${data.productName}`,async({page})=>{
    /*const username="standard_user"
    const password="secret_sauce"
    const productName="Sauce Labs Backpack"*/
    const pomanager=new Pomanager(page)
    //const login=new Login(page) //invoking the constructor with parameter page in Login module
    const login=pomanager.getLogin()
    await login.goto()
    await login.validLogin(data.username,data.password)

    //const dashboard=new Dashboard(page)
    const dashboard=pomanager.getDashboard()
    await dashboard.selectProduct(data.productName)
    await dashboard.moveToCart()

    //const cart=new Cart(page)
    const cart=pomanager.getCart()
    await cart.validateCart()
    await cart.clickCheckout()

    //const shipping=new ShippingDetails(page)
    const shipping=pomanager.getShippingDetails()
    await shipping.enterDetails("Annmary","John","6578")
    await shipping.clickContinue()

    //const summary=new Summary(page)
    const summary=pomanager.getSummary()
    await summary.verifySummary()
    await summary.clickFinish()
})
}
customizedtest("Customized testcase",async({page,testDataForOrder})=>{
    const pomanager=new Pomanager(page)
    //const login=new Login(page) //invoking the constructor with parameter page in Login module
    const login=pomanager.getLogin()
    await login.goto()
    await login.validLogin(testDataForOrder.username,testDataForOrder.password)

    //const dashboard=new Dashboard(page)
    const dashboard=pomanager.getDashboard()
    await dashboard.selectProduct(testDataForOrder.productName)
    await dashboard.moveToCart()

    //const cart=new Cart(page)
    const cart=pomanager.getCart()
    await cart.validateCart()
    await cart.clickCheckout()
})