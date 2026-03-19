//npx playwright test login.spec.ts

import {test,expect} from "@playwright/test"
import { Homepage } from "../pages/Homepage"
import { LoginPage } from "../pages/Loginpage"
import { MyAccountPage } from "../pages/Myaccountpage"
import { LogoutPage } from "../pages/Logoutpage"
import { TestConfig } from "../test.config"
import { beforeEach } from "node:test"
import { RandomDataUtil } from "../utils/randomDataGenerators"

let config:TestConfig
let homepage:Homepage
let loginpage:LoginPage
let myaccountpage:MyAccountPage
let logoutpage:LogoutPage

test.beforeEach(async ({page})=>{

    config = new TestConfig()
    await page.goto(config.appUrl)

    homepage = new Homepage(page)
    loginpage = new LoginPage(page)
    myaccountpage = new MyAccountPage(page)
    logoutpage = new LogoutPage(page)

})

test.afterEach(async ({page})=>{

    await page.waitForTimeout(3000)
    await page.close()
})

test ('Verify the login scenario', async ({})=>{

    //navigate to homepage->loginpage
    await homepage.clicklinkMyaccount()
    await homepage.clicklinklogin()

    await loginpage.setemail(config.email)
    await loginpage.setpassword(config.password)
    await loginpage.clickloginbutton()

    const myaccountpagexist = myaccountpage.isMyAccountPageExist()
    expect(myaccountpagexist).toBeTruthy()

})