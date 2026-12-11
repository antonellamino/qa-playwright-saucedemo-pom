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

        await loginPage.navegarLogin(); 
        await loginPage.iniciarSesion('standard_user', 'secret_sauce');
        await inventoryPage.agregarProductoCarrito('backpack');
        await inventoryPage.irAlCarrito();
        await cartPage.irAlCheckout();
    });

    test('US-0004 - CP01, verifica checkout con campos completos', async () => {

        await expect(checkoutPage.checkoutTitle).toHaveText('Checkout: Your Information');
        await checkoutPage.completarFormulario('Erika', 'Mino', '1900');
        await checkoutPage.continuarCheckout();
        await expect(checkoutPage.checkoutTitle).toHaveText('Checkout: Overview');
    })

    test('US-0004 - CP02, verifica checkout con campo firstname vacio', async () => {

        await expect(checkoutPage.checkoutTitle).toHaveText('Checkout: Your Information');
        await checkoutPage.completarFormulario('','Mino', '1900');
        await checkoutPage.continuarCheckout();
        await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
    });

    test('US-0004 - CP03, verifica checkout con campo lastname vacio', async () => {

        await expect(checkoutPage.checkoutTitle).toHaveText('Checkout: Your Information');
        await checkoutPage.completarFormulario('Erika','', '1900');
        await checkoutPage.continuarCheckout();
        await expect(checkoutPage.errorMessage).toHaveText('Error: Last Name is required');
    });

    test('US-0004 - CP04, verifica checkout con campo postal code vacio', async () => {

        await expect(checkoutPage.checkoutTitle).toHaveText('Checkout: Your Information');
        await checkoutPage.completarFormulario('Erika','Mino', '');
        await checkoutPage.continuarCheckout();
        await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required');
    });

    test('US-0004 - CP05, flujo E2E completo de compra exitosa hasta volver al catalogo', async () => {

        //se completan datos y se avanza al resumen de compra
        await checkoutPage.completarFormulario('Erika','Mino', '1900');
        await checkoutPage.continuarCheckout();
        await expect(checkoutPage.checkoutTitle).toHaveText('Checkout: Overview');

        //se valida que el producto y el total aparezcan en el resumen de compra
        await expect(checkoutPage.itemName).toHaveText('Sauce Labs Backpack');
        await expect(checkoutPage.totalItems).toHaveText('Total: $32.39');
        await checkoutPage.finishButton.click();
        await expect(checkoutPage.checkoutTitle).toHaveText('Checkout: Complete!');
        await expect (inventoryPage.cartBadge).not.toBeVisible();

        //cierre del ciclo y retorno al catalogo
        await checkoutPage.volverAlInicio();
        await expect(inventoryPage.pageTitle).toHaveText('Products');
    });

})