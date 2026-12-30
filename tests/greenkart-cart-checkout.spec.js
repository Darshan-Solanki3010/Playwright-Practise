// @ts-check
import { test, expect } from '@playwright/test';
import { openGreenKart, searchAndGetBrocolli } from './greenkart.helpers.js';

test.beforeEach(async ({ page }) => {
  await openGreenKart(page);
});

test('adds a product and proceeds to checkout', async ({ page }) => {
  const product = await searchAndGetBrocolli(page);

  await product.getByRole('button', { name: 'ADD TO CART' }).click();
  await expect(page.getByRole('link', { name: /Cart/ })).toContainText('1');

  await page.getByRole('link', { name: /Cart/ }).click();
  await expect(page.getByRole('button', { name: 'PROCEED TO CHECKOUT' })).toBeVisible();
  await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

  await expect(page).toHaveURL(/#\/cart$/);
  await expect(page.getByText('Brocolli - 1 Kg')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Place Order' })).toBeVisible();
});
//Gitpull test
