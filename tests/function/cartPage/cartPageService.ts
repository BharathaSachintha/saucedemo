import { Page, expect } from '@playwright/test';
import { cartPageElements } from './cartPageElement';
import * as playwrightUtils from '../../support/utils/playwrightUtils';

export async function clickCheckout(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, cartPageElements.checkout);
}

export async function verifyBackpackInCart(page: Page): Promise<void> {
    await playwrightUtils.waitForElement(page, cartPageElements.backpackInCart);
}

export async function verifyQuantity(page: Page, expected: string): Promise<void> {
    const quantities = await playwrightUtils.getAllTexts(page, cartPageElements.quantity);
    expect(quantities).toContain(expected);
}

export async function verifyPrice(page: Page, expected: string): Promise<void> {
    const prices = await playwrightUtils.getAllTexts(page, cartPageElements.price);
    expect(prices).toContain(expected);
}

export async function clickContinueShoppingCart(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, cartPageElements.continueShopping);
}

export async function verifyTotal(page: Page, expected: string): Promise<void> {
    const totalText = await playwrightUtils.getElementText(page.locator(cartPageElements.total));
    expect(totalText).toContain(expected);
}