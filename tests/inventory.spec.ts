import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Login.page';
import addRemoveData from '../test-data/inventory.data.json';
import { InventoryPage } from '../pages/inventory.page';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(addRemoveData.validLogin.username, addRemoveData.validLogin.password);
  inventoryPage = new InventoryPage(page);
  await expect(inventoryPage.getTitle()).toHaveText('Products');
});

test('add and remove items', async ({ page }) => {
  for (const productName of addRemoveData.productsToAdd) {
    await inventoryPage.addItemToCart(productName);
  }

  for (const productName of addRemoveData.productsToAdd) {
    await inventoryPage.removeItemFromCart(productName);
  }
});

test('verify menu options', async ({ page }) => {
 await inventoryPage.openMenu();
 await inventoryPage.verifyMenuOptions();
});

test('check menu navigation', async ({ page }) => {
  await inventoryPage.openMenu();
  await inventoryPage.goToAbout();
  await expect(page).toHaveURL('https://saucelabs.com/');
  await page.goBack();

  await inventoryPage.openMenu();
  await inventoryPage.goToAllItems();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await inventoryPage.closeMenu();
  
  await inventoryPage.openMenu();
  await inventoryPage.resetAppState();
  inventoryPage.verifyAppStateReset();
  // Add assertions to verify that the app state has been reset, if necessary.
  await inventoryPage.closeMenu();

  await inventoryPage.openMenu();
  await inventoryPage.goToLogout();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});