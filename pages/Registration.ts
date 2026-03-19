import {Page,expect,Locator} from "@playwright/test"

export class RegistrationPage{

    //locators
    private readonly page:Page
    private readonly Firstname:Locator
    private readonly Lastname:Locator
    private readonly Email:Locator
    private readonly Telephone:Locator
    private readonly Password:Locator
    private readonly Confirmpassword:Locator
    private readonly Newsletter:Locator
    private readonly Privacypolicy:Locator
    private readonly Continue:Locator
    private readonly Confirmationmessage:Locator

    //Constructor
    constructor (page:Page){
        this.page=page
        this.Firstname = page.locator('#input-firstname')
        this.Lastname = page.locator('#input-lastname')
        this.Email = page.locator('#input-email')
        this.Telephone = page.locator('#input-telephone')
        this.Password = page.locator('#input-password')
        this.Confirmpassword = page.locator('#input-confirm')
        this.Newsletter = page.locator('input[value="0"]')
        this.Privacypolicy = page.locator('input[value="1"][type="checkbox"]')
        this.Continue = page.locator('input[type="submit"]')
        this.Confirmationmessage = page.locator("h1:has-text('Your Account Has Been Created!')")
    }

    //actions

    async setFirstname(fname:string){
        await this.Firstname.fill(fname)
    }
    async setLastname(lname:string){
        await this.Lastname.fill(lname)
    }
    async setemail(email:string){
        await this.Email.fill(email)
    }
    async setTelephone(tel:string){
        await this.Telephone.fill(tel)
    }
    async setPassword(pass:string){
        await this.Password.fill(pass)
    }
    async setConfirmpassword(confirmpass:string){
        await this.Confirmpassword.fill(confirmpass)
    }
    async setNewsletter(){
        await this.Newsletter.check()
    }
    async setPrivacypolicy(){
        await this.Privacypolicy.check()
    }
    async setContinue(){
        await this.Continue.click()
    }
    async setmessageconfirmation(){
        return await this.Confirmationmessage.textContent()
    }
}