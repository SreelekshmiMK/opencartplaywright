import {test,Locator, Page} from "@playwright/test"
import { count, error } from "node:console"

export class SearchResult{

    //Locators
    private readonly page:Page
    private readonly SearchHeading:Locator
    private readonly SearchResult : Locator

    //Constructor
    constructor (page:Page){

        this.page = page
        this.SearchHeading = page.locator("#content h1")
        this.SearchResult = page.locator("h4 a")
    }

    //actions
    async isSearchHeadingPageExist(){
        try{
            const searchresultpage = await this.SearchHeading.textContent()
            return searchresultpage?.includes('Search -') ?? false
        }
        catch(err0r){
            return false
        }
    }
    async isSearchResultPageExist(productname:string){
        try{
            const resultcount = await this.SearchResult.count()
            for (let i=0; i<resultcount ;i++)
            {
                const product = this.SearchResult.nth(i)
                const title = await product.textContent()
                if(title === productname)
                {
                    return true
                }
            }
        }
        catch(error){
           console.log(`Sorry unbale to get the product, ${error}`)
        }
         return false
    }
    async isProductPage(productname : string){
        try{
            const productcount = await this.SearchResult.count()
            for(let i=0;i<productcount;i++)
            {
                const product = this.SearchResult.nth(i)
                const title = await product.textContent()
                if (title === productname)
                {
                    await product.click()
                }
            }
        }
        catch(error){
            return false
        }
    }
}