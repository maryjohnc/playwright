import {test} from "@playwright/test";
import { Pomanager } from "../pagesTS/Pomanager";
import testdata from "../utils/placeOrderTestData.json";
import { customizedtest } from "../utilsTS/testdata";
for(let data of testdata){
test(`end-to-end automation of shopping cart application using page object model in typescript for the product ${data.productName}`,async({page})=>{
    const pomanager=new Pomanager(page)
       const firstname="Annmary"
       const lastname="John"
       const pincode="686681"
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
       await shipping.enterDetails(firstname,lastname,pincode)
       await shipping.clickContinue()
   
       //const summary=new Summary(page)
       const summary=pomanager.getSummary()
       await summary.verifySummary()
       await summary.clickFinish() 
})
}

customizedtest("Customized testcase",async({page,testDataForOrder})=>{
   const pomanager=new Pomanager(page)
       /*const firstname="Annmary"
       const lastname="John"
       const pincode="686681"*/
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