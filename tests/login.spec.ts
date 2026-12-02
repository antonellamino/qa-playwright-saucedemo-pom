import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('modulo de inicio de sesion - ticket US-0001', () => {

    test('US-0001 - CP01- inicio de sesion exitoso con credenciales validas', async ({ page }) => {

        const loginPage = new LoginPage(page);
        
        await loginPage.navegarLogin();
        await loginPage.iniciarSesion("standard_user", "secret_sauce");

        //validacion de que redirigió
        await expect(page).toHaveURL(/inventory\.html/) //tiene autowaiting, h 5 seg

        //validación de que ademas de redirigir, cargó la página
        await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    });

    test('US-0001 - CP02- inicio de sesion fallido por usuario bloqueado', async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.navegarLogin();
        await loginPage.iniciarSesion("locked_out_user", "secret_sauce");

        //validacion de cartel de error visible
        await expect(loginPage.errorMessage).toBeVisible();

        //validacion de texto dentro del cartel de error
        await expect(loginPage.errorMessage).toContainText("Epic sadface: Sorry, this user has been locked out");

    });

    test('US-0001 - CP03 - inicio de sesion fallido por credenciales invalidas', async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.navegarLogin();
        await loginPage.iniciarSesion("usuario_falso", "clave_falsa");

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText("Epic sadface: Username and password do not match any user in this service");

    });


    test('US-0001 - CP04 - inicio de sesion fallido por username vacio', async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.navegarLogin();
        await loginPage.iniciarSesion("", "secret_sauce");

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText("Epic sadface: Username is required");

    });

    test('US-0001 - CP05 - inicio de sesion fallido por password vacio', async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.navegarLogin();
        await loginPage.iniciarSesion("standard_user", "");

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText("Epic sadface: Password is required");

    });

})