// @ts-check
import { test, expect } from '@playwright/test';
import { openGreenKart, searchAndGetBrocolli } from './greenkart.helpers.js';

test.beforeEach(async ({ page }) => {
  await openGreenKart(page);
});

test('increases and decreases product quantity', async ({ page }) => {
  const product = await searchAndGetBrocolli(page);
  const quantity = product.getByRole('spinbutton');

  await expect(quantity).toHaveValue('1');
  await product.getByRole('link', { name: '+', exact: true }).click();
  await expect(quantity).toHaveValue('2');
  await product.getByRole('link', { name: '–', exact: true }).click();
  await expect(quantity).toHaveValue('1');
});
