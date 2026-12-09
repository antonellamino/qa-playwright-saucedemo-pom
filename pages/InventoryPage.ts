import { Locator, Page } from '@playwright/test';

export class InventoryPage {

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]')
    }

    async agregarProductoCarrito(nombreProducto: string) {
        await this.page.locator(`[data-test="add-to-cart-sauce-labs-${nombreProducto}"]`).click();
    }

    async eliminarProductoCarrito(nombreProducto: string) {
        await this.page.locator(`[data-test="remove-sauce-labs-${nombreProducto}"]`).click();
    }

    //metodo para mirar el boton una vez que se agrega el producto al carrito, chequea si cambió
    getBotonRemove(nombreProducto: string): Locator {
        return this.page.locator(`[data-test="remove-sauce-labs-${nombreProducto}"]`);
    }

    async irAlCarrito(){
        await this.cartLink.click();
    }

}