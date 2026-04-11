import {type Page, type Locator, expect} from '@playwright/test';
import { BasePage } from './base.page';

export class InventoryPage extends BasePage { 
    readonly url: string = 'https://www.saucedemo.com/inventory.html';
    private readonly title: Locator;

    private readonly sopingCartLink: Locator;
    private readonly sopingCartBadge: Locator;

    private readonly menuButton: Locator;
    private readonly menucontainer: Locator;
    private readonly closeMenuButton: Locator;
    
    private readonly allItemsLink: Locator;
    private readonly aboutLink: Locator;
    private readonly logoutLink: Locator;
    private readonly resetAppStateLink: Locator;    


    private readonly addSauceLabsBackpack: Locator;
    private readonly addSauceLabsBikeLight: Locator;
    private readonly addSauceLabsBoltTShirt: Locator;
    private readonly addSauceLabsFleeceJacket: Locator;
    private readonly addSauceLabsOnesie: Locator;
    private readonly addTestAllTheThingsTShirtRed: Locator; 

    private readonly removeSauceLabsBackpack: Locator;
    private readonly removeSauceLabsBikeLight: Locator;
    private readonly removeSauceLabsBoltTShirt: Locator;
    private readonly removeSauceLabsFleeceJacket: Locator;
    private readonly removeSauceLabsOnesie: Locator;
    private readonly removeTestAllTheThingsTShirtRed: Locator


    constructor(page: Page) {
        super(page);
        this.title = page.locator('.title');

        this.sopingCartLink = page.locator('.shopping_cart_link');
        this.sopingCartBadge = page.locator('.shopping_cart_badge');

        this.menuButton = page.locator('#react-burger-menu-btn');
        this.closeMenuButton = page.locator('#react-burger-cross-btn');

        this.menucontainer = page.locator('#react-burger-menu-btn');
        this.allItemsLink = page.locator('#inventory_sidebar_link');
        this.aboutLink = page.locator('#about_sidebar_link');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.resetAppStateLink = page.locator('#reset_sidebar_link');

        this.addSauceLabsBackpack = page.locator('#add-to-cart-sauce-labs-backpack');
        this.addSauceLabsBikeLight = page.locator('#add-to-cart-sauce-labs-bike-light');
        this.addSauceLabsBoltTShirt = page.locator('#add-to-cart-sauce-labs-bolt-t-shirt');
        this.addSauceLabsFleeceJacket = page.locator('#add-to-cart-sauce-labs-fleece-jacket');
        this.addSauceLabsOnesie = page.locator('#add-to-cart-sauce-labs-onesie');
        this.addTestAllTheThingsTShirtRed = page.locator('[id="add-to-cart-test.allthethings()-t-shirt-(red)"]');
     
        this.removeSauceLabsBackpack = page.locator('#remove-sauce-labs-backpack');
        this.removeSauceLabsBikeLight = page.locator('#remove-sauce-labs-bike-light');
        this.removeSauceLabsBoltTShirt = page.locator('#remove-sauce-labs-bolt-t-shirt');
        this.removeSauceLabsFleeceJacket = page.locator('#remove-sauce-labs-fleece-jacket');
        this.removeSauceLabsOnesie = page.locator('#remove-sauce-labs-onesie');
        this.removeTestAllTheThingsTShirtRed = page.locator('[id="remove-test.allthethings()-t-shirt-(red)"]');
    }

    getTitle() {
        return this.page.locator('.title'); 
    }

    async addItemToCart(item: string) {
        switch (item) {
            case 'Sauce Labs Backpack':
                await this.addSauceLabsBackpack.click();
                await this.removeSauceLabsBackpack.isVisible();
                break;
            case 'Sauce Labs Bike Light':
                await this.addSauceLabsBikeLight.click();
                await this.removeSauceLabsBikeLight.isVisible();
                break;
            case 'Sauce Labs Bolt T-Shirt':
                await this.addSauceLabsBoltTShirt.click();
                await this.removeSauceLabsBoltTShirt.isVisible();
                break;
            case 'Sauce Labs Fleece Jacket':
                await this.addSauceLabsFleeceJacket.click();
                await this.removeSauceLabsFleeceJacket.isVisible();
                break;
            case 'Sauce Labs Onesie':
                await this.addSauceLabsOnesie.click();
                await this.removeSauceLabsOnesie.isVisible();
                break;
            case 'Test.allTheThings() T-Shirt (Red)':
                await this.addTestAllTheThingsTShirtRed.click();
                await this.removeTestAllTheThingsTShirtRed.isVisible();
                break;
            default:
                throw new Error(`Item "${item}" not found`);
        }
    }

    async removeItemFromCart(item: string) {
        switch (item) {
            case 'Sauce Labs Backpack':
                await this.removeSauceLabsBackpack.click();
                await this.addSauceLabsBackpack.isVisible();
                break;
            case 'Sauce Labs Bike Light':
                await this.removeSauceLabsBikeLight.click();
                await this.addSauceLabsBikeLight.isVisible();
                break;
            case 'Sauce Labs Bolt T-Shirt':
                await this.removeSauceLabsBoltTShirt.click();
                await this.addSauceLabsBoltTShirt.isVisible();
                break;
            case 'Sauce Labs Fleece Jacket':
                await this.removeSauceLabsFleeceJacket.click();
                await this.addSauceLabsFleeceJacket.isVisible();
                break;
            case 'Sauce Labs Onesie':
                await this.removeSauceLabsOnesie.click();
                await this.addSauceLabsOnesie.isVisible();
                break;
            case 'Test.allTheThings() T-Shirt (Red)':
                await this.removeTestAllTheThingsTShirtRed.click();
                await this.addTestAllTheThingsTShirtRed.isVisible();
                break;
            default:
                throw new Error(`Item "${item}" not found`);
        }
    }

    async goToCart() {
        await this.sopingCartLink.click();
    }

    async openMenu() {
        await this.menuButton.click();
        await this.menucontainer.isVisible();
    }

    async verifyMenuOptions() {
        await this.allItemsLink.isVisible();
        await this.aboutLink.isVisible();
        await this.logoutLink.isVisible();
        await this.resetAppStateLink.isVisible();
    }

    async closeMenu() {
        await this.closeMenuButton.click();
        await this.menucontainer.isHidden();

    }

    async goToAllItems() {
        await this.allItemsLink.click();
    }

    async goToAbout() {
        await this.aboutLink.click();
    }
    async goToLogout() {
        await this.logoutLink.click();
    }
    async resetAppState() {
        await this.resetAppStateLink.click();
    }

    async verifyAppStateReset() {
        await expect(this.sopingCartBadge).toBeHidden();
        await expect(this.removeSauceLabsBackpack).toBeHidden();
        await expect(this.removeSauceLabsBikeLight).toBeHidden();
        await expect(this.removeSauceLabsBoltTShirt).toBeHidden();
        await expect(this.removeSauceLabsFleeceJacket).toBeHidden();
        await expect(this.removeSauceLabsOnesie).toBeHidden();
        await expect(this.removeTestAllTheThingsTShirtRed).toBeHidden();
    }

}
