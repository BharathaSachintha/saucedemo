import cartPageLocators from '../../fixtures/locators/cartPage.json';

export const cartPageElements: {
  checkout: string;
  backpackInCart: string;
  quantity: string;
  price: string;
  continueShopping: string;
  total: string;
} = {
  checkout: cartPageLocators.checkout,
  backpackInCart: cartPageLocators.backpackInCart,
  quantity: cartPageLocators.quantity,
  price: cartPageLocators.price,
  continueShopping: cartPageLocators.continueShopping,
  total: cartPageLocators.total
};