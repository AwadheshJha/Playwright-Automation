import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput         = page.getByLabel('Email address');
    this.passwordInput      = page.getByLabel('Password');
    this.submitButton       = page.getByRole('button', { name: /sign in/i });
    this.errorMessage       = page.getByRole('alert');
    this.rememberMeCheckbox = page.getByLabel('Remember me');
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot password/i });
  }

  async goto(): Promise<void> {
    await super.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillAndVerify(this.emailInput, email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async loginAndWait(email: string, password: string, redirectUrl: string): Promise<void> {
    await this.login(email, password);
    await this.page.waitForURL(redirectUrl);
  }

  async getErrorMessage(): Promise<string> {
    await this.waitForElement(this.errorMessage);
    return (await this.errorMessage.textContent()) ?? '';
  }

  async isLoginPage(): Promise<boolean> {
    return (await this.getCurrentUrl()).includes('/login');
  }
}
