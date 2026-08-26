import { test, expect } from '@playwright/test';
import { locators } from '../locators/transactions.locators.js';

test.beforeEach(async ({ page }) => {
  await page.goto('https://transaction-page-zeta.vercel.app');
});

test('Status filter should reduce transaction count', async ({ page }) => {
  await expect(page.getByText(/of 55 transactions/i)).toBeVisible();
  await page.locator(locators.statusFilter).click();
  await page.getByText(locators.unmatched).click();
  await expect(page.getByText(/of (?!55)\d+ transactions/i)).toBeVisible();
});

test('Search should show matching transactions', async ({ page }) => {
  await page.locator(locators.search).fill('Manual');
  const rows = page.locator(locators.rows);
  await expect(rows.first()).toBeVisible();
  await expect(rows.first()).toContainText('Manual');
});

test('Clear all should return all transactions', async ({ page }) => {
  await page.locator(locators.statusFilter).click();
  await page.getByText('Unmatched', { exact: true }).click();
  await page.locator(locators.clearAll).click();
  await expect(
    page.getByText(/of 55 transactions/i)
  ).toBeVisible();
});