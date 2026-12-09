import {test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('modulo de gestion del carrito de compras desde /cart.html', () => {

    let inventoryPage: InventoryPage;
    let loginPage: LoginPage;
    let cartPage: CartPage;

    test.beforeEach( async ({page}) => {

        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);

        await loginPage.navegarLogin();
        await loginPage.iniciarSesion('standard_user', 'secret_sauce');
        await inventoryPage.agregarProductoCarrito('backpack');
        await inventoryPage.irAlCarrito();
    });

    test('US-0003 - CP01, verificar producto en el carrito con cantidad 1', async({page}) => {

        await expect(cartPage.pageTitle).toHaveText('Your Cart');
        await expect(cartPage.getProductoPorNombre('Sauce Labs Backpack')).toBeVisible(); 
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await expect(cartPage.quantityItem).toHaveText('1');
    });

    test('US-0003 - CP02, verificar que se eliminó producto desde adentro del carrito', async() => {
        
        await cartPage.eliminarProductoDelCarrito('backpack');
        await expect(cartPage.getProductoPorNombre('Sauce Labs Backpack')).not.toBeVisible(); 
        await expect(inventoryPage.cartBadge).not.toBeVisible();
    });

    test('US-0003 - CP03, volver al catalogo y verificar que se mantuvo estado del carrito', async() => {
        
        await cartPage.continuarComprando();
        await expect(inventoryPage.pageTitle).toHaveText('Products');
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });
})
