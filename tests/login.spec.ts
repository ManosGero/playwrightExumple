import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Login.page';
import { InventoryPage } from '../pages/inventory.page';
import logiData from '../test-data/login.data.json';

test.describe('Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  
  });

  test('tc_invalid_login', async () => {
    await loginPage.login(logiData.invalidLogin.username, logiData.invalidLogin.password);
    await expect(loginPage.getErrorMessage()).toBeVisible();
    await expect(loginPage.getErrorMessage()).toHaveText(
      logiData.invalidLogin.expectedError
    );
  });

  test('tc_valid_login', async ({ page }) => {
    await loginPage.login(logiData.validLogin.username, logiData.validLogin.password);
    const inventoryPage = new InventoryPage(page);
    await expect(page).toHaveURL(inventoryPage.url);
  });
});

