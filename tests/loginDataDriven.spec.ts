//npx playwright test loginDataDriven.spec.ts

import {test,expect} from "@playwright/test"
import { Homepage } from "../pages/Homepage"
import { LoginPage } from "../pages/Loginpage"
import { MyAccountPage } from "../pages/Myaccountpage"
import { TestConfig } from "../test.config"
import { DataProvider } from "../utils/dataprovider"
import { config } from "node:process"

//Load testdata from json
const jsonpath = "testdata/logindata.json"
const testdatajson = DataProvider.getTestDataFromJson(jsonpath) //to call the data fom testdata using json

for (const data of testdatajson){

    test (`Data from datadriven ${data.testName}`,async({page})=>{
        const config = new TestConfig()
        await page.goto(config.appUrl)

        const homepage = new Homepage(page)
        await homepage.clicklinkMyaccount()
        await homepage.clicklinklogin()

        const loginpage = new LoginPage(page)
        await loginpage.setemail(data.email)
        await loginpage.setpassword(data.password)

        if (data.expected.toLowerCase()==='success'){

            const myaccount = new MyAccountPage(page)
            await myaccount.isMyAccountPageExist()
            expect(myaccount).toBeTruthy()
        }
        else{
             const errormsg = await loginpage.seterrormessage()
             expect(errormsg).toContain('Warning')
        }

    })
}