import { Page,expect } from '@playwright/test';
import { checkoutPageElements } from './checkoutPageElement';
import * as playwrightUtils from '../../support/utils/playwrightUtils';

export async function fillCheckoutDetails(
  page: Page,
  firstName: string,
  lastName: string,
  postalCode: string
): Promise<void> {
  await playwrightUtils.fillInput(page, checkoutPageElements.firstName, firstName);
  await playwrightUtils.fillInput(page, checkoutPageElements.lastName, lastName);
  await playwrightUtils.fillInput(page, checkoutPageElements.postalCode, postalCode);
}

export async function clickContinue(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, checkoutPageElements.continue);
}

export async function clickFinish(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, checkoutPageElements.finish);
}

export async function verifyThankYou(page: Page): Promise<void> {
    await playwrightUtils.waitForElement(page, checkoutPageElements.thankYou);
}

export async function verifyCheckoutComplete(page: Page): Promise<void> {
    await playwrightUtils.waitForElement(page, checkoutPageElements.checkoutComplete);
}

export async function verifyThankYouMessage(page: Page, expected: string): Promise<void> {
    const message = await playwrightUtils.getElementText(page.locator(checkoutPageElements.thankYouMessage));
    expect(message).toContain(expected);
}

export async function verifyCheckoutCompleteMessage(page: Page, expected: string): Promise<void> {
    const message = await playwrightUtils.getElementText(page.locator(checkoutPageElements.checkoutCompleteMessage));
    expect(message).toContain(expected);
}