import { test, expect } from '@fixtures/index';

/**
 * Dashboard E2E Tests
 * Depends on storageState auth (see auth.setup.ts)
 */
test.describe('Dashboard', () => {

  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.goto();
  });

  test('@smoke dashboard loads and shows heading', async ({ dashboardPage }) => {
    const heading = await dashboardPage.getHeadingText();
    expect(heading.length).toBeGreaterThan(0);
  });

  test('@smoke navigation items are present', async ({ dashboardPage }) => {
    const items = await dashboardPage.getNavItems();
    expect(items.length).toBeGreaterThan(0);
    expect(items).toContain('Home');
  });

  test('@regression user can log out from dashboard', async ({ dashboardPage, page }) => {
    await dashboardPage.logout();
    await expect(page).toHaveURL(/\/login/);
  });

  test('@regression dashboard is not accessible when unauthenticated', async ({ browser }) => {
    // Fresh context — no stored auth
    const context = await browser.newContext();
    const page    = await context.newPage();

    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login/);

    await context.close();
  });

  test('@smoke notification bell is visible', async ({ dashboardPage }) => {
    await dashboardPage.assertVisible(dashboardPage.notificationBell);
  });

  test('@regression visual snapshot of dashboard header @visual', async ({ page, dashboardPage }) => {
    await dashboardPage.goto();
    await expect(page.getByRole('banner')).toMatchAriaSnapshot();
  });
});
