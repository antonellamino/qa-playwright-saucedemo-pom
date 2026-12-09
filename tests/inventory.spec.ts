import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('modulo de gestion del carrito de compras desde el catalogo - ticket US-0002', () => {

    let inventoryPage: InventoryPage;
    let loginPage: LoginPage;


    //se ejecuta antes de cada test que este dentro del mismo test describe para no tener que repetir pasos
    test.beforeEach( async ({ page }) => {

        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);

        await loginPage.navegarLogin();
        await loginPage.iniciarSesion('standard_user', 'secret_sauce');
    });


    test('US-0002 - CP01- , agregar un producto al carrito y verificar contador', async () => {

        await inventoryPage.agregarProductoCarrito('backpack');

        await expect(inventoryPage.getBotonRemove('backpack')).toBeVisible();
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('US-0002 - CP02- , agregar 3 productos al carrito y verificar contador', async () => {

        await inventoryPage.agregarProductoCarrito('backpack');
        await inventoryPage.agregarProductoCarrito('bolt-t-shirt');
        await inventoryPage.agregarProductoCarrito('fleece-jacket');

        await expect(inventoryPage.getBotonRemove('backpack')).toBeVisible();
        await expect(inventoryPage.cartBadge).toHaveText('3');
    });

    test('US-0002 - CP03- , quitar producto del carrito', async () => {

        await inventoryPage.agregarProductoCarrito('backpack');
        await inventoryPage.eliminarProductoCarrito('backpack');

        await expect(inventoryPage.cartBadge).not.toBeVisible();
    });
})