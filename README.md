# Automatización E2E - SauceDemo (Playwright y TypeScript)

Suite de pruebas automatizadas End-to-End (E2E) desarrollada sobre la aplicación web [SauceDemo](https://www.saucedemo.com/), implementando **Playwright** con **TypeScript** con una arquitectura estricta de **Page Object Model (POM)**.

---

## Tecnologías y Arquitectura

* **Framework de automatización:** Playwright
* **Lenguaje:** TypeScript
* **Patrón de diseño:** Page Object Model (POM) estricto (encapsulamiento de locators y acciones de negocio dentro de clases Page, manteniendo los archivos `.spec.ts` enfocados exclusivamente en flujos y aserciones).
* **Integración Continua (CI):** GitHub Actions

---

## Estructura del Proyecto

```text
qa-automation-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml      # Pipeline de ejecución automática en GitHub Actions
├── pages/
│   ├── LoginPage.ts            # Locators y acciones de autenticación
│   ├── InventoryPage.ts        # Locators y acciones del catálogo y ordenamiento
│   ├── CartPage.ts             # Locators y acciones del carrito de compras
│   ├── CheckoutPage.ts         # Locators y acciones del flujo completo de checkout
│   └── MenuPage.ts             # Locators y acciones del flujo de menu hamburguesa para logout y reset app
├── tests/
│   ├── login.spec.ts           # Casos de prueba de inicio de sesión (US-0001)
│   ├── inventory.spec.ts       # Casos de prueba del catálogo de productos (US-0002)
│   ├── cart.spec.ts            # Casos de prueba de gestión del carrito (US-0003)
│   ├── checkout.spec.ts        # Casos de prueba de formulario y compra E2E (US-0004)
│   └── menu.spec.ts            # Casos de prueba menu hamburgesa
├── playwright.config.ts        # Configuración global de navegadores, reportes y timeouts
└── package.json
└── README.md
```

## Cobertura de Pruebas

- **US-0001 (Login):** Inicio de sesión válido y mensajes de error ante credenciales incorrectas o campos vacíos.
- **US-0002 (Inventario):** Visualización de catálogo, ordenamiento de productos y agregado al carrito.
- **US-0003 (Carrito):** Verificación de ítems agregados, eliminación de productos y navegación al checkout.
- **US-0004 (Checkout):** Validación de campos obligatorios del formulario (`CP01` a `CP04`) y flujo E2E completo de compra hasta la confirmación final (`CP05`).
- **US-0005 (Menu):** Verificación de menu hamburguesa, link logout y link reset all.



 
1.  Clonar el repositorio e instalar dependencias:
```bash
   git clone [https://github.com/antonellamino/qa-automation-saucedemo.git](https://github.com/antonellamino/qa-automation-saucedemo.git)
   cd qa-automation-saucedemo
   npm install
   npx playwright install
```

2.  Ejecutar toda la suite de pruebas:

```bash
    npx playwright test
```
3.  Ejecutar un módulo específico en Chromium:
```bash
    npx playwright test tests/checkout.spec.ts --project=chromium
```
4.  Abrir el reporte HTML de resultados:
```bash
    npx playwright show-report
```
