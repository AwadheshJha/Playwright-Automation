import { test, expect } from '@fixtures/index';
import { users }         from '@data/testData';

/**
 * Login E2E Tests
 * Covers: valid login, invalid credentials, field validation, session persistence
 */
test.describe('Authentication — Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('@smoke valid user can log in and reach dashboard', async ({ loginPage, page }) => {
    await loginPage.login(users.standard.email, users.standard.password);
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('@regression invalid credentials show error message', async ({ loginPage }) => {
    await loginPage.login(users.invalid.email, users.invalid.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toMatch(/invalid credentials|email or password/i);
  });

  test('@regression empty form shows validation errors', async ({ loginPage }) => {
    await loginPage.submitButton.click();
    await expect(loginPage.emailInput).toHaveAttribute('aria-invalid', 'true');
    await expect(loginPage.passwordInput).toHaveAttribute('aria-invalid', 'true');
  });

  test('@regression invalid email format is rejected', async ({ loginPage }) => {
    await loginPage.emailInput.fill('not-an-email');
    await loginPage.submitButton.click();
    await expect(loginPage.emailInput).toHaveAttribute('aria-invalid', 'true');
  });

  test('@regression remember-me checkbox persists session', async ({ loginPage, context }) => {
    await loginPage.rememberMeCheckbox.check();
    await loginPage.login(users.standard.email, users.standard.password);

    const cookies = await context.cookies();
    const sessionCookie = cookies.find((c) => c.name === 'session');
    expect(sessionCookie?.expires).toBeGreaterThan(Date.now() / 1000 + 60 * 60 * 24);
  });

  test('@smoke login page has correct title', async ({ loginPage }) => {
    await loginPage.assertTitle(/sign in/i);
  });

  test('@regression forgot password link navigates correctly', async ({ loginPage, page }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/\/forgot-password/);
  });
});
