//npx playwright test accountcreation.spec.ts

import {test,expect,Locator} from "@playwright/test"
import { Homepage } from "../pages/Homepage"
import { RegistrationPage } from "../pages/Registration"
import { RandomDataUtil } from "../utils/randomDataGenerators"
import { TestConfig } from "../test.config"

let config:TestConfig
let homepage:Homepage
let registrationpage:RegistrationPage

test.beforeEach(async({page})=>{

     //navigate to the URL
    config = new TestConfig()
    await page.goto(config.appUrl)

    homepage = new Homepage(page)
    registrationpage = new RegistrationPage(page)

})

test.afterEach(async({page})=>{
    await page.waitForTimeout(3000)
    await page.close()
})

test ("User registration test", async ({})=>{

    //Click on MyAccount & Register
   
    await homepage.clicklinkMyaccount()
    await homepage.clicklinkRegister()

    //Fill up the registration form
   
    await registrationpage.setFirstname(RandomDataUtil.getFirstName())
    await registrationpage.setLastname(RandomDataUtil.getlastName())
    await registrationpage.setemail(RandomDataUtil.getEmail())
    await registrationpage.setTelephone(RandomDataUtil.getPhoneNumber())
    
    const Password = RandomDataUtil.getPassword()
    await registrationpage.setPassword(Password)
    await registrationpage.setConfirmpassword(Password)

    await registrationpage.setPrivacypolicy()
    await registrationpage.setContinue()

    await registrationpage.setmessageconfirmation()

  
})
