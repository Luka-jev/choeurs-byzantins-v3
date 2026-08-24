import { expect, test } from '@playwright/test';

test.describe('Nous connaître', () => {
  test('renders the approved section tree', async ({ page }) => {
    await page.goto('/nous-connaitre/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Nous connaître',
      }),
    ).toBeVisible();

    for (const name of [
      'Notre histoire',
      'Discours fondateur',
      'Vision & missions',
      'Organisation',
      'UNESCO',
      'Nos partenaires',
      'Comptes & rapports',
      'Ils parlent de nous',
      'Soutenir notre action ❤️',
    ]) {
      await expect(page.getByRole('link', { name: new RegExp(name) })).toBeVisible();
    }
  });

  test('renders the UNESCO page with the official source link', async ({ page }) => {
    await page.goto('/nous-connaitre/unesco/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'UNESCO',
      }),
    ).toBeVisible();

    await expect(
      page.getByRole('link', {
        name: /Lire la fiche officielle/,
      }),
    ).toHaveAttribute('href', 'https://ich.unesco.org/fr/RL/le-chant-byzantin-01508?RL=01508');
  });
});
