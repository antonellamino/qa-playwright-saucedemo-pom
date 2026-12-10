import { Page, Locator } from '@playwright/test';

export class CheckoutPage {

    readonly page: Page;
    readonly checkoutTitle: Locator;
    readonly cancelButton: Locator;
    readonly continueButton: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly pc: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutTitle = page.locator('[data-test="title"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.pc = page.locator('[data-test="postalCode"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async completarFormulario(firstName: string='', lastName: string='', pc: string=''){
        if(firstName) await this.firstName.fill(firstName);
        if(lastName) await this.lastName.fill(lastName);
        if(pc) await this.pc.fill(pc);
    }

    continuarCheckout(){
        this.continueButton.click();
    }
}