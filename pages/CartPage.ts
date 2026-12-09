import { Locator, Page } from "@playwright/test";


export class CartPage {

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;
    readonly quantityItem: Locator;



    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.quantityItem = page.locator('[data-test="item-quantity"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async irAlCheckout(){
        await this.checkoutButton.click();
    }

    async continuarComprando(){
        await this.continueShoppingButton.click();
    }

    async eliminarProductoDelCarrito(nombreProducto: string){
        await this.page.locator(`[data-test="remove-sauce-labs-${nombreProducto}"]`).click();
    }

    getProductoPorNombre(nombreProducto: string) {
        return this.page.locator('[data-test="inventory-item-name"]', { hasText: nombreProducto })
    }
}