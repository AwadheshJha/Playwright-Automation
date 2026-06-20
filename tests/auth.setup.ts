import { test as setup } from '@playwright/test';
import { users } from '@data/testData';

const authFile = '.auth/user.json';

/**
 * Auth Setup — runs once before all test projects.
 * Logs in, then saves the storage state (cookies + localStorage)
 * so all subsequent test files start already authenticated.
 *
 * @see playwright.config.ts → projects[0] (setup)
 */
setup('authenticate', async ({ page }) => {
  await page.goto('/login');

  await page.getByLabel('Email address').fill(users.standard.email);
  await page.getByLabel('Password').fill(users.standard.password);
  await page.getByRole('button', { name: /sign in/i }).click();

  // Wait for a reliable post-login indicator
  await page.waitForURL('**/dashboard');
  await page.getByTestId('user-menu').waitFor({ state: 'visible' });

  // Persist auth state for re-use across test workers
  await page.context().storageState({ path: authFile });
});
