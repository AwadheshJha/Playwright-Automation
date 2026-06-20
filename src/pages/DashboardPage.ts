import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly userMenu: Locator;
  readonly navItems: Locator;
  readonly pageHeading: Locator;
  readonly logoutButton: Locator;
  readonly notificationBell: Locator;

  constructor(page: Page) {
    super(page);
    this.userMenu         = page.getByTestId('user-menu');
    this.navItems         = page.getByRole('navigation').getByRole('link');
    this.pageHeading      = page.getByRole('heading', { level: 1 });
    this.logoutButton     = page.getByRole('button', { name: /log out/i });
    this.notificationBell = page.getByTestId('notification-bell');
  }

  async goto(): Promise<void> {
    await super.goto('/dashboard');
  }

  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.logoutButton.click();
    await this.page.waitForURL('**/login');
  }

  async getHeadingText(): Promise<string> {
    return (await this.pageHeading.textContent()) ?? '';
  }

  async getNavItems(): Promise<string[]> {
    return this.navItems.evaluateAll(
      (els) => els.map((el) => el.textContent?.trim() ?? '')
    );
  }
}
