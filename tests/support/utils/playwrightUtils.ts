import { Page, Locator } from '@playwright/test';
import { Logger } from '../log/logger';

export async function navigateTo(page: Page, url: string): Promise<void> {
  Logger.info(`Navigating to: ${url}`);
  await page.goto(url);
}

export function getLocator(page: Page, selector: string): Locator {
  return page.locator(selector);
}

export function getFirstLocator(page: Page, selector: string): Locator {
  return page.locator(selector).first();
}

export function getChildLocator(parent: Locator, selector: string): Locator {
  return parent.locator(selector);
}

export async function fillInput(
  page: Page,
  selector: string,
  value: string
): Promise<void> {
  Logger.info(`Filling input [${selector}] with "${value}"`);
  await page.locator(selector).fill(value);
}

export async function pressKey(
  page: Page,
  selector: string,
  key: string
): Promise<void> {
  Logger.info(`Pressing key "${key}" on [${selector}]`);
  await page.locator(selector).press(key);
}

export async function clickElement(page: Page, selector: string): Promise<void> {
  Logger.info(`Clicking element [${selector}]`);
  await page.locator(selector).click();
}

export async function clickFirstElement(
  page: Page,
  selector: string
): Promise<void> {
  Logger.info(`Clicking first element [${selector}]`);
  await page.locator(selector).first().click();
}

export async function getElementCount(
  page: Page,
  selector: string
): Promise<number> {
  const count: number = await page.locator(selector).count();
  Logger.info(`Element count for [${selector}]: ${count}`);
  return count;
}

export async function getElementText(locator: Locator): Promise<string> {
  return await locator.innerText();
}

export async function getAllTexts(
  page: Page,
  selector: string
): Promise<string[]> {
  const locator: Locator = page.locator(selector);
  const count: number = await locator.count();
  const texts: string[] = [];

  for (let i = 0; i < count; i++) {
    texts.push(await locator.nth(i).innerText());
  }

  return texts;
}

export async function isElementVisible(
  page: Page,
  selector: string
): Promise<boolean> {
  return await page.locator(selector).isVisible();
}

export async function scrollToBottom(page: Page): Promise<void> {
  Logger.info('Scrolling to bottom of page');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
}

export async function waitForElement(
  page: Page,
  selector: string
): Promise<void> {
  Logger.info(`Waiting for element [${selector}]`);
  await page.locator(selector).waitFor();
}