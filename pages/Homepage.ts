import {Page,expect,Locator} from "@playwright/test"

export class Homepage{

//locators
private readonly page:Page
private readonly linkMyaccount:Locator
private readonly linkRegister:Locator
private readonly linkLogin:Locator
private readonly textSearch:Locator
private readonly buttonsearch:Locator

//constructor
constructor (page:Page){

    this.page = page
    this.linkMyaccount = page.locator('span:has-text("My Account")') 
    this.linkRegister = page.locator('a:has-text("Register")')
    this.linkLogin = page.locator('a:has-text("Login")')
    this.textSearch = page.locator("input[placeholder='Search']")
    this.buttonsearch = page.locator("button[type='button'][class*='default btn']")
}

//actions
async isHomepagexist(){
    let title:string = await this.page.title()
    if(title){
        return true
    }
    return false
}

async clicklinkMyaccount(){
    try{
        await this.linkMyaccount.click()
    }
    catch(error){
        console.log(`Sorry unable to find the page!,${error}`)
        throw error
    }
    
}

async clicklinkRegister(){
    try{
           await this.linkRegister.click()
    }
    catch (error){
        console.log(`Sorry unable to find the page!,${error}`)
        throw error
    }
}
async clicklinklogin(){
    try{
        await this.linkLogin.click()
    }
    catch(error){
        console.log(`Sorry unable to find the page!,${error}`)
        throw error
    }
}
async clickSearchbar(pname:string){
    try{
        await this.textSearch.fill(pname)
    }
    catch(error){
        console.log(`Sorry unable to find the page!,${error}`)
        throw error
    }   
}
async clicksearchicon(){
    try{
        await this.buttonsearch.click()
    }
    catch(error){
        console.log(`Sorry unable to find the page!,${error}`)
        throw error
    } 
}

}
