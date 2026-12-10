const { expect } = require("@playwright/test")

class Summary
{
    constructor(page)
    {
        this.page=this.page
        this.item=page.locator(".inventory_item_name")
        this.total=page.locator(".summary_subtotal_label")
        this.finishbtn=page.locator("#finish")
        this.header=page.locator(".complete-header")
    }
    async verifySummary()
    {
    await this.item.waitFor()
    console.log(await this.total.textContent())
    await expect(this.total).toBeVisible()
    }
    async clickFinish()
    {
    await this.finishbtn.click()
    await expect(this.header).toHaveText("Thank you for your order!")
    }
}
module.exports=Summary