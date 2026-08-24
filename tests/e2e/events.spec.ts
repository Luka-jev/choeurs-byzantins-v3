import { expect, test } from '@playwright/test';

test.describe('Événements', () => {
  test('renders the event landing page', async ({ page }) => {
    await page.goto('/evenements/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Événements',
      }),
    ).toBeVisible();

    for (const name of [
      'Concerts',
      'Festivals byzantins',
      'Résidences artistiques',
      'Conférences & rencontres',
    ]) {
      await expect(page.getByRole('link', { name: new RegExp(name) })).toBeVisible();
    }
  });

  test('renders the concerts page and its rhythm', async ({ page }) => {
    await page.goto('/evenements/concerts/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Concerts',
      }),
    ).toBeVisible();

    await expect(page.getByText('Deux années sur trois')).toBeVisible();
  });

  test('renders festivals as a strategy with confirmations pending', async ({ page }) => {
    await page.goto('/evenements/festivals-byzantins/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Festivals byzantins',
      }),
    ).toBeVisible();

    await expect(page.getByText('Des participations à confirmer')).toBeVisible();

    await expect(page.getByText('Vasile Ionescu')).toBeVisible();
  });
});
