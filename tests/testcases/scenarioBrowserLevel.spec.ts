import { test, expect, Page } from '@playwright/test';
import * as loginPageService from '../function/loginPage/loginPageService';
import * as inventoryPageService from '../function/inventoryPage/inventoryPageService';
import * as cartPageService from '../function/cartPage/cartPageService';
import * as checkoutPageService from '../function/checkoutPage/checkoutPageService';
import loginDetails from '../fixtures/config/loginDetails.json';
import * as randomDataGenerator from '../support/randomDataGenerator/dataGenerator';
import { masterDataList } from '../support/utils/variableList/masterDataList';

test.describe('SauceDemo Login Tests', () => {

  test.beforeEach(async ({ page }: { page: Page }) => {
    // Navigate and login once before each test
    await loginPageService.navigateToSauceDemo(page);
    await loginPageService.loginWithValidCredentials(
      page,
      loginDetails.qa.username,
      loginDetails.qa.password
    );
    await loginPageService.verifyLoginAfter(page, masterDataList.productPageTitle);
    await expect(page).toHaveURL(/.*\/inventory.html/);
  });

  test.afterEach(async ({ page }) => {
    // cleanup after each test, e.g., remove storage and reload
    await page.context().clearCookies();
    await page.context().clearPermissions();
  });

  test('Validate inventory page list exists after login', async ({ page }: { page: Page }) => {
    await inventoryPageService.getInventoryItemsCount(page);
  });

  test('Testcase 1: Complete checkout flow', async ({ page }: { page: Page }) => {
    const firstname=randomDataGenerator.getRandomFirstName();
    const lastname=randomDataGenerator.getRandomLastName();
    const zipCode=randomDataGenerator.getRandomZipCode();
    // 4. Click "Add to cart" below "Sauce Labs Backpack"
    await inventoryPageService.addBackpackToCart(page);
    // 5. Click cart icon in the top right
    await inventoryPageService.clickCartIcon(page);
    // 6. Click "Checkout"
    await cartPageService.clickCheckout(page);
    // 7. Enter "First Name","Last Name" and "Zip/Postal Code"
    await checkoutPageService.fillCheckoutDetails(page, firstname, lastname, zipCode);
    // 10. Click "Continue"
    await checkoutPageService.clickContinue(page);
    // 11. Click "Finish"
    await checkoutPageService.clickFinish(page);
    // 12. Verify page contains "Thank you for your order!"
    await checkoutPageService.verifyThankYouMessage(page, masterDataList.thankYouMessage);
    // 13. Verify page contains "Checkout: Complete!"
    await checkoutPageService.verifyCheckoutCompleteMessage(page, masterDataList.checkoutCompleteMessage);
  });

  test('Testcase 2: Add multiple items and verify cart', async ({ page }: { page: Page }) => {
    // 2. Click "Add to cart" below "Sauce Labs Backpack"
    await inventoryPageService.addBackpackToCart(page);
    // 3. Click "Sauce Labs Backpack"
    await inventoryPageService.clickBackpack(page);
    // 4. Click the button above and on the right of "Sauce Labs Backpack" (Add to cart on details)
    await inventoryPageService.addToCartOnDetails(page);
    // 5. Click "Continue Shopping"
    await inventoryPageService.clickContinueShopping(page);
    // 6. Click cart icon at the top right
    await inventoryPageService.clickCartIcon(page);
    // 7. Verify page contains "Sauce Labs Backpack"
    await cartPageService.verifyBackpackInCart(page);
    // 8. Verify page contains "1"
    await cartPageService.verifyQuantity(page, '1');
    // 9. Verify page contains "2"
    await cartPageService.verifyQuantity(page, '2');
    // 11. Click "Continue Shopping"
    await cartPageService.clickContinueShoppingCart(page);
    // 12. Click cart icon at the top right
    await inventoryPageService.clickCartIcon(page);
    // 13. Verify cart icon count should be "2"
    const badgeCount = await inventoryPageService.getCartBadgeCount(page);
    expect(badgeCount).toBe('2');
  });

});