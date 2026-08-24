import { expect, test } from '@playwright/test';

test('mobile navigation covers the viewport and locks the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await page.locator('[data-mobile-menu-trigger]').click();

  const panel = page.locator('[data-mobile-panel]');

  await expect(panel).toBeVisible();
  await expect(panel).toHaveAttribute('aria-hidden', 'false');

  const bounds = await panel.boundingBox();

  expect(bounds).not.toBeNull();
  expect(bounds?.x).toBeLessThanOrEqual(1);
  expect(bounds?.y).toBeLessThanOrEqual(1);
  expect(bounds?.width).toBeGreaterThanOrEqual(389);
  expect(bounds?.height).toBeGreaterThanOrEqual(843);

  const bodyOverflow = await page.evaluate(() => getComputedStyle(document.body).overflow);

  expect(bodyOverflow).toBe('hidden');

  await page.getByRole('group').filter({ hasText: 'Nous connaître' }).locator('summary').click();

  await expect(page.getByRole('link', { name: 'Notre histoire' })).toBeVisible();
});
