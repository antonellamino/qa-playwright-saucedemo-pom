import { test, expect } from '@playwright/test';
import { MenuPage } from '../pages/MenuPage';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('menu hamburguesa - ticket US-0005', () => {

    let loginPage : LoginPage;

    test.beforeEach( async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navegarLogin();
        await loginPage.iniciarSesion('standard_user', 'secret_sauce');
    })

    test('US0005 - CP01, ir al menu hamburguesa y cerrar sesión', async ({ page }) => {
        const menuPage = new MenuPage(page);
        await menuPage.irAlMenu();
        await expect(menuPage.logoutLink).toBeVisible();
        await menuPage.logoutLink.click();
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('US0005 - CP02, ir al menu hamburguesa y resetear app', async ({ page }) => {

        const menuPage = new MenuPage(page);
        const inventoryPage = new InventoryPage(page);

        await inventoryPage.agregarProductoCarrito('backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await menuPage.irAlMenu();
        await expect(menuPage.resetLink).toBeVisible();
        await menuPage.resetLink.click();
        await expect(inventoryPage.cartBadge).not.toBeVisible();
    });

})