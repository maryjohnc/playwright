import { test } from "@playwright/test";
interface TestDataForOrder{
    username:string;
    password:string;
    productName:string;
}
export const customizedtest=test.extend<{testDataForOrder:TestDataForOrder}>({
testDataForOrder:{
    username:"standard_user",
    password:"secret_sauce",
    productName:"Sauce Labs Backpack"
}
})