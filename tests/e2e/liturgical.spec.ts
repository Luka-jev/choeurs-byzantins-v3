import { expect, test } from '@playwright/test';

test.describe('Activités liturgiques', () => {
  test('renders the landing page and the five choirs', async ({ page }) => {
    await page.goto('/activites-liturgiques/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Activités liturgiques',
      }),
    ).toBeVisible();

    for (const name of [
      'Saint Jean Koukouzèle',
      'Chorale grecque',
      'Chorale bulgare',
      'Chorale antiochienne',
      'Chorale roumaine',
      'Chorale serbe',
      'Rejoindre une chorale',
    ]) {
      await expect(page.getByRole('link', { name: new RegExp(name) })).toBeVisible();
    }
  });

  test('renders a choir profile with its facts', async ({ page }) => {
    await page.goto('/activites-liturgiques/chorale-grecque/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Chorale grecque',
      }),
    ).toBeVisible();

    await expect(page.getByText('Lambros Taklis')).toBeVisible();
    await expect(page.getByText('Environ 10 chanteurs')).toBeVisible();
  });

  test('renders the patron page without the disputed polyphony claim', async ({ page }) => {
    await page.goto('/activites-liturgiques/saint-jean-koukouzele/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Saint Jean Koukouzèle',
      }),
    ).toBeVisible();

    await expect(page.getByText('Une figure majeure de l’art psaltique')).toBeVisible();

    await expect(page.getByText(/introduction de la polyphonie/i)).toHaveCount(0);
  });
});
