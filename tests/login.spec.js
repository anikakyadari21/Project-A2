import {test} from  '@playwright/test'
import loginPage from '../Pages/login.page.js'
import loginData from '../TestData/loginData.json'


test("login feature 3 with methods", async ({page}) => {
    let loginpg = new loginPage(page)

    let url = loginData.url
    let usn = loginData.username
    let pwd = loginData.passowrd

    //? launch the url
    await page.goto(url)

    //? call POM methods

    await loginpg.enterUsername(usn)
    await loginpg.enterPassword(pwd)
    await loginpg.clickSubmit()
   
    //? combined methods :

    // await loginpg.loginProcess(usn,pwd)
    
})