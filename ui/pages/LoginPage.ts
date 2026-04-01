import { expect, type Locator, type Page } from "@playwright/test";
import { acceptCookiesIfPresent } from "../helpers/cookies";

export class LoginPage {
  readonly page: Page;
  readonly loginModal: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly submitButtonLoading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginModal = page.locator('div.login-form[class*="LoginModal_loginModal"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.passwordInput = page.locator('[data-qa="login_password"]');
    this.submitButton = page.locator('[data-qa="login_submit_btn"]');
    this.submitButtonLoading = page.locator(
      '[data-qa="login_submit_btn"][class*="loading"]'
    );
  }

  /** Opens `/login` and dismisses the cookie banner when present. */
  async goto(): Promise<void> {
    await this.page.goto("/login");
    await acceptCookiesIfPresent(this.page);
  }

  async loginWithEmailOrUsername(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await expect(this.submitButton).toBeEnabled();
    await this.submitButton.click();
    await this.submitButtonLoading.waitFor({ state: 'visible' });
    await this.submitButtonLoading.waitFor({ state: 'hidden' });
    await expect(this.loginModal).toBeHidden();
  }
}
