import { test, expect } from '@applitools/eyes-playwright/fixture';
import * as loginPageService from '../function/loginPage/loginPageService';
import * as inventoryPageService from '../function/inventoryPage/inventoryPageService';
import * as cartPageService from '../function/cartPage/cartPageService';
import * as checkoutPageService from '../function/checkoutPage/checkoutPageService';
import loginDetails from '../fixtures/config/loginDetails.json';
import * as randomDataGenerator from '../support/randomDataGenerator/dataGenerator';
import { masterDataList } from '../support/utils/variableList/masterDataList';

test.describe('SauceDemo Applitools Level Tests', () => {

  test.beforeEach(async ({ page }) => {
    await loginPageService.navigateToSauceDemo(page);

    await loginPageService.loginWithValidCredentials(
      page,
      loginDetails.qa.username,
      loginDetails.qa.password
    );

    // Common assertion after login
    await loginPageService.verifyLoginAfter(page, masterDataList.productPageTitle);
  });

  test('Visual login flow with Eyes', async ({ page, eyes }) => {
    // Only visual check needed
    await eyes.check('Inventory page');
  });

  test('Testcase 1: Complete checkout flow with visual checks', async ({ page, eyes }) => {

    const firstname=randomDataGenerator.getRandomFirstName();
    const lastname=randomDataGenerator.getRandomLastName();
    const zipCode=randomDataGenerator.getRandomZipCode();

    await eyes.check('Inventory page after login');

    await inventoryPageService.addBackpackToCart(page);
    await inventoryPageService.clickCartIcon(page);

    await eyes.check(masterDataList.eyesCartPageItems);

    await cartPageService.clickCheckout(page);

    await eyes.check(masterDataList.eyesCheckoutStepOne);

    await checkoutPageService.fillCheckoutDetails(page, firstname, lastname, zipCode);
    await checkoutPageService.clickContinue(page);

    await eyes.check(masterDataList.eyesCheckoutStepTwo);

    await checkoutPageService.clickFinish(page);

    await eyes.check(masterDataList.eyesCheckoutCompletePage);

    await checkoutPageService.verifyThankYouMessage(page, masterDataList.thankYouMessage);
    await checkoutPageService.verifyCheckoutCompleteMessage(page, masterDataList.checkoutCompleteMessage);
  });

  test('Testcase 2: Add multiple items and verify cart with visual checks', async ({ page, eyes }) => {

    await eyes.check(masterDataList.eyesInventoryPage);

    await inventoryPageService.addBackpackToCart(page);
    await inventoryPageService.clickBackpack(page);

    await eyes.check(masterDataList.eyesInventoryPageAfterAddingItem);

    await inventoryPageService.addToCartOnDetails(page);
    await inventoryPageService.clickContinueShopping(page);
    await inventoryPageService.clickCartIcon(page);

    await eyes.check(masterDataList.eyesCartPageMultipleItems);

    await cartPageService.verifyBackpackInCart(page);
    await cartPageService.verifyQuantity(page, '1');
    await cartPageService.verifyQuantity(page, '2');

    await cartPageService.clickContinueShoppingCart(page);
    await inventoryPageService.clickCartIcon(page);

    const badgeCount = await inventoryPageService.getCartBadgeCount(page);
    expect(badgeCount).toBe('2');
  });

});