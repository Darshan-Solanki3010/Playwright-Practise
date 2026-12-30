// @ts-check
import { test, expect } from '@playwright/test';
import { openGreenKart, searchAndGetBrocolli } from './greenkart.helpers.js';

test.beforeEach(async ({ page }) => {
  await openGreenKart(page);
});

test('searches for an existing product', async ({ page }) => {
  const product = await searchAndGetBrocolli(page);

  await expect(product.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
  await expect(product.locator('.product-price')).toHaveText('120');
});
