import { expect, test } from '@playwright/test';

test('desktop navigation exposes the five approved sections', async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.goto('/');

  for (const label of [
    'Nous connaître',
    'Activités liturgiques',
    'Événements',
    'École des Chœurs Byzantins',
    'Nous soutenir',
  ]) {
    await expect(page.getByRole('button', { name: label })).toBeVisible();
  }
});

test('an old top-level route redirects to the new tree', async ({ page }) => {
  await page.goto('/academie/');

  await expect(page).toHaveURL(/\/ecole\/$/);
});
