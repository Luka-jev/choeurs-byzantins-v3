import { expect, test } from '@playwright/test';

test.describe('École des Chœurs Byzantins', () => {
  test('renders the school landing page and its planned sections', async ({ page }) => {
    await page.goto('/ecole/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'École des Chœurs Byzantins',
      }),
    ).toBeVisible();

    for (const name of [
      'Présentation de l’école',
      'Parcours de formation',
      'Socle commun',
      'Spécialisations',
      'Cycles pédagogiques',
      'Certifications',
      'Stages & masterclasses',
      'Pôle jeunesse',
      'Témoignages',
    ]) {
      await expect(page.getByRole('link', { name: new RegExp(name) })).toBeVisible();
    }
  });

  test('renders the published presentation page', async ({ page }) => {
    await page.goto('/ecole/presentation/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Présentation de l’école',
      }),
    ).toBeVisible();

    await expect(page.getByText('Institut Orthodoxe Saint-Serge, Paris')).toBeVisible();

    await expect(page.getByText('Lambros Taklis')).toBeVisible();
  });
});
