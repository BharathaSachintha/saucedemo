import { Page ,expect} from '@playwright/test';
import { loginPageElements } from './loginPageElement';
import * as playwrightUtils from '../../support/utils/playwrightUtils';

export async function navigateToSauceDemo(page: Page): Promise<void> {
    await playwrightUtils.navigateTo(page, '/');
    await playwrightUtils.waitForElement(page, loginPageElements.username);
}

export async function loginWithValidCredentials(
    page: Page,
    username: string,
    password: string
): Promise<void> {
    await playwrightUtils.fillInput(page, loginPageElements.username, username);
    await playwrightUtils.fillInput(page, loginPageElements.password, password);
    await playwrightUtils.clickElement(page, loginPageElements.loginButton);
}

export async function verifyLoginSuccess(page: Page): Promise<boolean> {
    const isProductsVisible: boolean = await playwrightUtils.isElementVisible(
        page,
        loginPageElements.productsTitle
    );

    const currentUrl: string = page.url();

    return isProductsVisible && currentUrl.includes('/inventory.html');
}

export async function verifyLoginAfter(page: Page, expectedMessage: string): Promise<void> {
    const errorMessage = await playwrightUtils.getElementText(page.locator(loginPageElements.productsTitle));
    expect(errorMessage).toContain(expectedMessage);
}