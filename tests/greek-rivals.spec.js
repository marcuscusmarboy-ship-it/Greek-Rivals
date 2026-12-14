import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('loads the full 12-character selection screen', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'GREEK RIVALS' })).toBeVisible();
  await expect(page.locator('.heroCard')).toHaveCount(12);
  for (const name of ['Zeus', 'Athena', 'Ares', 'Minotaur', 'Cerberus', 'Medusa', 'Hydra', 'Hades', 'Kronos', 'Hermes', 'Thanatos', 'Perseus']) {
    await expect(page.locator('.heroCard').filter({ hasText: name.toUpperCase() })).toHaveCount(1);
  }
});

test('selects a Shadow and shows its ability kit', async ({ page }) => {
  await page.locator('.heroCard').filter({ hasText: 'THANATOS' }).click();
  await expect(page.locator('.heroCard').filter({ hasText: 'THANATOS' })).toHaveClass(/selected/);
  await expect(page.locator('#heroDetails')).toContainText('DEATH MARK');
  await expect(page.locator('#heroDetails')).toContainText('SHADOWSTEP');
  await expect(page.locator('#heroDetails')).toContainText('SOUL HARVEST');
});

test('enters a match and supports ability keys and pause/resume', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await page.locator('.heroCard').filter({ hasText: 'PERSEUS' }).click();
  await page.getByRole('button', { name: 'ENTER THE ARENA' }).click();
  await expect(page.locator('#hud')).toBeVisible();
  await expect(page.locator('#heroName')).toHaveText('PERSEUS');
  await expect(page.locator('canvas')).toBeVisible();

  await page.keyboard.press('q');
  await page.keyboard.press('e');
  await page.keyboard.press('Escape');
  await expect(page.locator('#pause')).toBeVisible();
  await page.getByRole('button', { name: 'RESUME BATTLE' }).click();
  await expect(page.locator('#pause')).toBeHidden();

  expect(pageErrors).toEqual([]);
});

test('selection screen remains usable on a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.heroCard')).toHaveCount(12);
  await expect(page.getByRole('button', { name: 'ENTER THE ARENA' })).toBeVisible();
});
