import { Page, Locator } from '@playwright/test';

export class CheckoutPage {

    readonly page: Page;
    readonly checkoutTitle: Locator;
    readonly cancelButton: Locator;
    readonly continueButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutTitle = page.locator('[data-test="title"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.continueButton = page.locator('[data-test="continue"]');
    }

    
}