import { Page, Locator } from '@playwright/test';

export class LoginPage{

    readonly page: Page;
    readonly userNameIput: Locator;
    readonly userPasswordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;


    constructor(page: Page) {
        this.page = page;
        this.userNameIput = page.locator('[data-test="username"]');
        this.userPasswordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test=login-button]');
        this.errorMessage = page.locator('[data-test=error]');
    }

    async navegarLogin() {
        await this.page.goto('/');
    }

    async iniciarSesion(username: string='', password: string=''){
        if(username) await this.userNameIput.fill(username);
        if(password) await this.userPasswordInput.fill(password);
        await this.loginButton.click();
    }
    
}
