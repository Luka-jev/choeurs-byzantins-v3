import { expect, test } from '@playwright/test';

test.describe('Identité et soutien', () => {
  test('affiche le slogan sur la page d’accueil', async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem('choeurs-byzantins:intro-seen', '1');
    });

    await page.goto('/');

    await expect(page.getByText('La Voix des origines', { exact: true })).toBeVisible();
  });

  test('ouvre le popup de soutien après le début de la navigation', async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem('choeurs-byzantins:intro-seen', '1');
      window.sessionStorage.setItem('choeurs-byzantins:session-page-views', '1');
    });

    await page.goto('/');

    const dialog = page.locator('[data-donation-prompt]');

    await expect(dialog).toBeVisible({ timeout: 4_000 });

    await expect(
      dialog.getByRole('link', {
        name: 'Soutenir sur HelloAsso',
      }),
    ).toHaveAttribute('href', 'https://www.helloasso.com/associations/choeurs-byzantins');
  });

  test('publie le formulaire officiel d’adhésion', async ({ page }) => {
    await page.goto('/nous-soutenir/adherer/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Adhérer',
      }),
    ).toBeVisible();

    await expect(
      page.getByRole('link', {
        name: 'Adhérer sur HelloAsso',
      }),
    ).toHaveAttribute(
      'href',
      'https://www.helloasso.com/associations/choeurs-byzantins/adhesions/adhesion-choeurs-byzantins',
    );
  });
});
