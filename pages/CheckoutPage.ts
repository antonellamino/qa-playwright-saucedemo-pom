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
    readonly itemName: Locator;
    readonly totalItems: Locator;
    readonly finishButton: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutTitle = page.locator('[data-test="title"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.pc = page.locator('[data-test="postalCode"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.itemName = page.locator('[data-test="inventory-item-name"]');
        this.totalItems = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.backHomeButton = page.locator('[data-test="back-to-products"]');  
    }

    async completarFormulario(firstName: string='', lastName: string='', pc: string=''){
        if(firstName) await this.firstName.fill(firstName);
        if(lastName) await this.lastName.fill(lastName);
        if(pc) await this.pc.fill(pc);
    }

    async continuarCheckout(){
        await this.continueButton.click();
    }

    async volverAlInicio(){
        await this.backHomeButton.click();
    }


}