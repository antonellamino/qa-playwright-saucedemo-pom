import { Page, Locator } from '@playwright/test';

export class MenuPage {

    readonly page : Page;
    readonly menuButton: Locator;
    readonly resetLink: Locator;
    readonly logoutLink: Locator;


    constructor( page:Page ){
        this.page = page;
        this.menuButton = page.getByRole('button', { name: 'Open Menu' });
        this.resetLink = page.locator('[data-test="reset-sidebar-link"]');
        this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    }

    async irAlMenu(){
        await this.menuButton.click();
    }

    async logout(){
        await this.irAlMenu;
        await this.logoutLink.click();
    }

    async reset(){
        this.irAlMenu;
        await this.resetLink.click();
    }
}