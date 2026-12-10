import { Locator, Page } from "@playwright/test"

export class ShippingDetails
{
  page:Page
  fname:Locator
  lname:Locator
  pin:Locator
  continuebtn:Locator
    constructor(page:Page){
        this.page=page
        this.fname=page.locator("#first-name")
        this.lname=page.locator("#last-name")
        this.pin=page.locator("#postal-code")
        this.continuebtn=page.locator("#continue")
    }
    async enterDetails(firstname:string,lastname:string,pincode:string)
    {
      await this.fname.fill(firstname)
      await this.lname.fill(lastname)
      await this.pin.fill(pincode)
    }
    async clickContinue()
    {
      await this.continuebtn.click()
    }
}
//module.exports=ShippingDetails