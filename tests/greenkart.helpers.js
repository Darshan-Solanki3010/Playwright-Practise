// @ts-check
import { expect } from '@playwright/test';

export const baseUrl = 'https://rahulshettyacademy.com/seleniumPractise/#/';

export async function openGreenKart(page) {
  await page.goto(baseUrl);
  await expect(page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' })).toBeVisible();
}

export async function searchAndGetBrocolli(page) {
  await page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' }).fill('Brocolli');
  const product = page.locator('.product').filter({ hasText: 'Brocolli - 1 Kg' });
  await expect(product).toBeVisible();
  return product;
}

export async function openCountryPage(page) {
  const product = await searchAndGetBrocolli(page);
  await product.getByRole('button', { name: 'ADD TO CART' }).click();
  await expect(page.getByRole('link', { name: /Cart/ })).toContainText('1');

  await page.getByRole('link', { name: /Cart/ }).click();
  await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
  await expect(page).toHaveURL(/#\/cart$/);

  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page).toHaveURL(/#\/country$/);
  await expect(page.getByText('Choose Country')).toBeVisible();
}
