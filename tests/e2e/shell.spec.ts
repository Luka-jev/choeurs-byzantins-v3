import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page, type TestInfo } from '@playwright/test';

function runsOnMobile(testInfo: TestInfo): boolean {
  return testInfo.project.name.includes('mobile');
}

function collectRuntimeErrors(page: Page): string[] {
  const errors: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(`console: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => {
    errors.push(`pageerror: ${error.message}`);
  });

  return errors;
}

test.describe('shell institutionnel', () => {
  test('affiche un accueil structuré sans erreur côté navigateur', async ({ page }, testInfo) => {
    const runtimeErrors = collectRuntimeErrors(page);

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveTitle(/Chœurs Byzantins/);
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.locator('main#contenu')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();

    const mainHeading = page.getByRole('heading', { level: 1 });
    await expect(mainHeading).toHaveCount(1);
    await expect(mainHeading).toBeVisible();
    expect(await page.getByRole('navigation', { includeHidden: true }).count()).toBeGreaterThan(0);

    if (runsOnMobile(testInfo)) {
      await expect(page.locator('[data-mobile-menu-trigger]')).toBeVisible();
      await expect(page.locator('[data-mega-trigger="about"]')).toBeHidden();
    } else {
      await expect(page.locator('[data-mega-trigger="about"]')).toBeVisible();
      await expect(page.locator('[data-mobile-menu-trigger]')).toBeHidden();
    }

    expect(runtimeErrors).toEqual([]);
  });

  test('ouvre et ferme le méga-menu au clavier en restaurant le focus', async ({
    page,
  }, testInfo) => {
    test.skip(runsOnMobile(testInfo), 'Le méga-menu desktop est masqué sur mobile.');

    await page.goto('/');

    const trigger = page.locator('[data-mega-trigger="about"]');
    const panel = page.locator('[data-mega-panel="about"]');

    await expect(trigger).toBeVisible();
    await expect(panel).toBeHidden();
    await trigger.focus();
    await trigger.press('Enter');

    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();

    const firstPanelLink = panel.getByRole('link').first();
    await expect(firstPanelLink).toBeVisible();
    await firstPanelLink.focus();
    await page.keyboard.press('Escape');

    await expect(panel).toBeHidden();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  });

  test('gère le dialogue mobile, le piège de focus et Escape', async ({ page }, testInfo) => {
    test.skip(!runsOnMobile(testInfo), 'Le dialogue mobile est masqué sur desktop.');

    await page.goto('/');

    const trigger = page.locator('[data-mobile-menu-trigger]');
    const panel = page.locator('[data-mobile-panel]');
    const closeButton = page.locator('[data-mobile-menu-close]');

    await expect(trigger).toBeVisible();
    await expect(trigger).toContainText('Menu');
    await expect(panel).toBeHidden();
    await trigger.focus();
    await trigger.press('Enter');

    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await expect(panel).toHaveAttribute('role', 'dialog');
    await expect(panel).toHaveAttribute('aria-modal', 'true');
    await expect(closeButton).toBeFocused();

    await page.keyboard.press('Shift+Tab');
    expect(
      await panel.evaluate((element) => element.contains(element.ownerDocument.activeElement)),
    ).toBe(true);
    await page.keyboard.press('Tab');
    await expect(closeButton).toBeFocused();

    const firstPanelLink = panel.getByRole('link').first();
    await firstPanelLink.focus();
    await page.keyboard.press('Escape');

    await expect(panel).toBeHidden();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  });

  test('rend une vraie page 404', async ({ page }) => {
    const response = await page.goto('/cette-page-n-existe-pas/');

    expect(response?.status()).toBe(404);
    await expect(page.locator('main#contenu')).toBeVisible();

    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toHaveCount(1);
    await expect(heading).toHaveText(/404|introuvable/i);
  });

  test('expose le styleguide dans le serveur de développement', async ({ page }) => {
    const response = await page.goto('/dev/styleguide/');

    expect(response?.ok()).toBe(true);
    await expect(page.locator('main#contenu')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/styleguide|guide de styles/i);
  });

  test('ne présente aucune violation axe détectable sur l’accueil', async ({ page }) => {
    await page.goto('/');

    const results = await new AxeBuilder({ page }).analyze();
    const violations = results.violations.map(({ help, id, impact, nodes }) => ({
      id,
      impact,
      help,
      targets: nodes.flatMap(({ target }) => target),
    }));

    expect(violations).toEqual([]);
  });
});
