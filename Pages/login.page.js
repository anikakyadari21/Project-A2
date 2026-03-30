class loginPage{
    constructor(page){
        this.usernameTextField =  page.locator('input#username')
        this.passwordTextField =  page.locator('input#password')
        this.submitButton = page.getByRole('button',{name:'Submit'})
    }
    //? method to enter username
    async enterUsername(username){
        await this.usernameTextField.fill(username)
    }
    //? method to enter password
    async enterPassword(passowrd){
        await this.passwordTextField.fill(passowrd)
    }
    //? method to click submit
    async clickSubmit(){
        await this.submitButton.click()
    }

    // async loginProcess(username,password){
    //     await this.enterUsername(username)
    //     await this.enterPassword(password)
    //     await this.clickSubmit()
    // }
}

export default loginPage