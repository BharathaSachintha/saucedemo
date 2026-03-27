import { Page,expect } from '@playwright/test';
import { inventoryPageElements } from './inventoryPageElement';
import * as playwrightUtils from '../../support/utils/playwrightUtils';

export async function addBackpackToCart(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, inventoryPageElements.backpackAddToCart);
}

export async function clickBackpack(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, inventoryPageElements.backpackLink);
}

export async function addToCartOnDetails(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, inventoryPageElements.productDetailsAddToCart);
}

export async function clickContinueShopping(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, inventoryPageElements.continueShopping);
}

export async function clickCartIcon(page: Page): Promise<void> {
    await playwrightUtils.clickElement(page, inventoryPageElements.cartIcon);
}

export async function getCartBadgeCount(page: Page): Promise<string> {
    return await playwrightUtils.getElementText(page.locator(inventoryPageElements.cartBadge));
}

export async function getInventoryItemsCount(page: Page): Promise<number> {
    const itemCount = await page.locator(inventoryPageElements.inventoryItem).count();
    expect(itemCount).toBeGreaterThan(0);
    return itemCount;
}