import { test, Locator, expect, Page } from '@playwright/test';


export class loginPage {
    readonly page: Page;
    readonly signInButton: Locator;
    readonly emailInput: Locator
    readonly passwordInput: Locator
    readonly loginButton: Locator
    readonly checkbox: Locator

    constructor(page: Page) {
         this.page = page;
         this.signInButton = this.page.getByRole('link', { name: 'Sign In' });
         this.emailInput = this.page.getByLabel('Email Address');
         this.passwordInput = this.page.getByLabel('Password');
         this.loginButton = this.page.getByRole('button', { name: 'Log in' });
         this.checkbox = this.page.getByRole('checkbox', { name: 'Remember me' });
     }
   




    async url() {
        await this.page.goto('https://staging.lguids.com.ph/');
    };
    async login(email: string, password: string) {
        await this.signInButton.click();
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.checkbox.check();
        await this.page.waitForTimeout(2000);
        await this.loginButton.click();
        await this.page.waitForTimeout(2000);
    }        
        

}