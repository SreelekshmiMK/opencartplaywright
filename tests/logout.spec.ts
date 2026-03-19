//npx playwright test logout.spec.ts

import {test,expect} from "@playwright/test"
import { Homepage } from "../pages/Homepage"
import { MyAccountPage } from "../pages/Myaccountpage"
import { LoginPage } from "../pages/Loginpage"
import { LogoutPage } from "../pages/Logoutpage"
import { TestConfig } from "../test.config"

let config : TestConfig
let homepage : Homepage
let myaccountpage : MyAccountPage
let loginpage : LoginPage
let logoutpage :LogoutPage

test.beforeEach(async({page})=>{

    config = new TestConfig
    await page.goto(config.appUrl)

    homepage = new Homepage(page)
    loginpage = new LoginPage(page)
    myaccountpage = new MyAccountPage(page)
    //logoutpage = new LogoutPage(page)
})

test.afterEach(async({page})=>{

    await page.waitForTimeout(3000)
    await page.close()
})

test("Verify the logout scenario",async({})=>{
    
    await homepage.clicklinkMyaccount()
    await homepage.clicklinklogin()

    await loginpage.setemail(config.email)
    await loginpage.setpassword(config.password)
    await loginpage.clickloginbutton()

    expect(await myaccountpage.isMyAccountPageExist()).toBeTruthy()
    //expect(myaccountpage).toBeTruthy()

    const logout = await myaccountpage.clicklogout()
    //expect(logout.setcontimuebutton()).toBe(true)

    homepage = await logout.setcontimuebutton()
    
    expect(await homepage.isHomepagexist()).toBeTruthy()
})
