import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('modulo de checkout', () => {

    let checkoutPage: CheckoutPage;
    let cartPage: CartPage;
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;


    test.beforeEach( async ({ page }) => {

        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.iniciarSesion('standard_user', 'secret_sauce');
        await inventoryPage.agregarProductoCarrito('backpack');
        await cartPage.irAlCheckout();
    });

    
})