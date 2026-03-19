import {Locator,Page} from "@playwright/test"
import { Homepage } from "../pages/Homepage"

export  class LogoutPage{

    //Locators
    private readonly page:Page
    private readonly Logoutbutton:Locator
    private readonly continuebutton:Locator

    //Constructor
    constructor (page:Page){
        this.page=page
        this.Logoutbutton= page.locator(".list-group-item:has-text('Logout')")
        this.continuebutton =page.locator("a:has-text('Continue')")
    }

    //actions
    async setlogoutbutton(){
        await this.Logoutbutton.click()
    }

    async setcontimuebutton(){
        await this.continuebutton.click()
        return new Homepage(this.page)
    }
}