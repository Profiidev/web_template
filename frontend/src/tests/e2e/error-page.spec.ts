import { expect } from '@playwright/test';
import { test } from '#test_helpers/e2e-fixture.ts';
import { setupSession } from '#test_helpers/session.ts';
import { gotoReady } from '#test_helpers/layout.ts';

test.beforeEach(async ({ context }) => setupSession(context));

test('unknown route shows the 404 page', async ({ page }) => {
  await gotoReady(page, '/does-not-exist');

  await expect(page.getByText('404', { exact: true })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Page not found' })
  ).toBeVisible();
});

test('go home leaves the error page', async ({ page }) => {
  await gotoReady(page, '/does-not-exist');
  await page.getByRole('link', { name: 'Go home' }).click();

  await expect(page).toHaveURL(/\/$/);
});
