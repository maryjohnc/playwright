import { Locator, Page } from "@playwright/test"

const { expect } = require("@playwright/test")

export class Cart
{
    page:Page
    item:Locator
    checkoutbtn:Locator
    constructor(page:Page){
        this.page=page
        this.item=page.locator(".inventory_item_name")
        this.checkoutbtn=page.locator("#checkout")

    }
    async validateCart()
    {
        await this.item.waitFor()
        await expect(this.item).toBeVisible()
    }
    async clickCheckout()
    {
        await this.checkoutbtn.click()
    }
}
//module.exports=Cart