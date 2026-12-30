// @ts-check
import { test, expect } from '@playwright/test';
import { openGreenKart, openCountryPage } from './greenkart.helpers.js';

test.beforeEach(async ({ page }) => {
  await openGreenKart(page);
});

test('places an order after selecting country and terms', async ({ page }) => {
  await openCountryPage(page);

  await page.getByRole('combobox').selectOption({ label: 'India' });
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Proceed', exact: true }).click();

  await expect(page.getByText('Thank you, your order has been placed successfully')).toBeVisible();
});

test('does not place an order when terms are not accepted', async ({ page }) => {
  await openCountryPage(page);

  await page.getByRole('combobox').selectOption({ label: 'India' });
  await page.getByRole('button', { name: 'Proceed', exact: true }).click();

  await expect(page).toHaveURL(/#\/country$/);
  await expect(page.getByText('Thank you, your order has been placed successfully')).not.toBeVisible();
});

test('does not place an order when country is not selected', async ({ page }) => {
  await openCountryPage(page);

  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Proceed', exact: true }).click();

  await expect(page).toHaveURL(/#\/country$/);
  await expect(page.getByText('Thank you, your order has been placed successfully')).not.toBeVisible();
});
