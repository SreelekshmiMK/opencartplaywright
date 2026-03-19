import {test,expect,Locator,Page} from "@playwright/test"
import { error } from "node:console"
import { LogoutPage } from "./Logoutpage"

export class MyAccountPage{

    //Locators
    private readonly page:Page
    private readonly myaccountheading:Locator
    private readonly logoutbutton:Locator

    //Constructor
    constructor (page:Page){
        this.page = page
        this.myaccountheading = page.locator('h2:has-text("My Account")')
        this.logoutbutton = page.locator(".list-group-item:has-text('Logout')")
    }

    //actions
    async isMyAccountPageExist(){
        try{
            const isvisible = await this.myaccountheading.isVisible()
            return true
        }
        catch{
            console.log(`Sorry, The page is not visible, ${error}`)
            return false
        }
    }
    async clicklogout(){
        try{
            const logoutbutton = await this.logoutbutton.click()
            return new LogoutPage(this.page)
        }
        catch{
            console.log(`Sorry, unable to move forward with the Logout CTA,${error}`)
            throw error
        }
    }
}


