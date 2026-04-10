import {type Page} from '@playwright/test';

export class InventoryPage { 
    readonly url: string = 'https://www.saucedemo.com/inventory.html';

    constructor(public page: Page) { }

    getTitle() {
        return this.page.locator('.title'); 
    }

}