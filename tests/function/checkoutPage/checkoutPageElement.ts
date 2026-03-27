import checkoutPageLocators from '../../fixtures/locators/checkoutPage.json';

export const checkoutPageElements: {
  firstName: string;
  lastName: string;
  postalCode: string;
  continue: string;
  finish: string;
  thankYou: string;
  checkoutComplete: string;
  thankYouMessage: string;
  checkoutCompleteMessage: string;
} = {
  firstName: checkoutPageLocators.firstName,
  lastName: checkoutPageLocators.lastName,
  postalCode: checkoutPageLocators.postalCode,
  continue: checkoutPageLocators.continue,
  finish: checkoutPageLocators.finish,
  thankYou: checkoutPageLocators.thankYou,
  checkoutComplete: checkoutPageLocators.checkoutComplete,
  thankYouMessage: checkoutPageLocators.thankYouMessage,
  checkoutCompleteMessage: checkoutPageLocators.checkoutCompleteMessage
};