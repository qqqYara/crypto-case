import { test, expect } from '@playwright/test';

test.describe('Crypto Case', () => {
  test('shows dashboard shell and market section', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Market Console')).toBeVisible();
    await expect(page.getByRole('switch', { name: 'Toggle dark mode' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Market Dashboard' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Market Dominance' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Markets', exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Search coin or symbol…')).toBeVisible();
  });
});
