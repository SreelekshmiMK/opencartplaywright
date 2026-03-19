import {test,expect,Locator, Page} from "@playwright/test"

export class LoginPage{

    //Locators
    private readonly page:Page
    private readonly loginemailaddress:Locator
    private readonly loginpassword:Locator
    private readonly loginbutton:Locator
    private readonly incorrecterrormsg:Locator

    //Constructor
    constructor(page:Page){
        this.page=page
        this.loginemailaddress = page.locator("input[name='email']")
        this.loginpassword = page.locator("input[name='password']")
        this.loginbutton = page.locator('input[type="submit"]')
        this.incorrecterrormsg = page.locator(".alert alert-danger alert-dismissible")

    }

    //actions
    async setemail(email:string){
        await this.loginemailaddress.fill(email)
    }

    async setpassword(password:string){
        await this.loginpassword.fill(password)
    }

    async clickloginbutton(){
        await this.loginbutton.click()
    }

    async seterrormessage(){
        return (this.incorrecterrormsg.textContent());
    }
}