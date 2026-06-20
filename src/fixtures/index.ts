import { test as base, Page } from '@playwright/test';
import { LoginPage }     from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';

/**
 * Custom fixture types — extend as you add more page objects
 */
type PageFixtures = {
  loginPage:     LoginPage;
  dashboardPage: DashboardPage;
  authenticatedPage: Page;
};

/**
 * Extended test object with all page-object fixtures pre-wired.
 * Import `test` from this file in every spec — never from @playwright/test directly.
 *
 * Usage:
 *   import { test, expect } from '@fixtures/index';
 *
 *   test('user can logout', async ({ dashboardPage }) => {
 *     await dashboardPage.goto();
 *     await dashboardPage.logout();
 *   });
 */
export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  /**
   * Provides a Page that is already authenticated.
   * Reads stored auth state — set up by auth.setup.ts
   */
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: '.auth/user.json',
    });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});

export { expect } from '@playwright/test';
