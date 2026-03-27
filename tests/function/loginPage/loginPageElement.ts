import loginPageLocators from '../../fixtures/locators/loginPage.json';

export const loginPageElements: {
  username: string;
  password: string;
  loginButton: string;
  productsTitle: string;
} = {
  username: loginPageLocators.username,
  password: loginPageLocators.password,
  loginButton: loginPageLocators.loginButton,
  productsTitle: loginPageLocators.productsTitle
};