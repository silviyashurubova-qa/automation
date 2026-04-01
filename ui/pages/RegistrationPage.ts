import { expect, type Locator, type Page } from "@playwright/test";
import type { NewUser } from "../../test-data/new-user";
import { acceptCookiesIfPresent } from "../helpers/cookies";
export class RegistrationPage {
  readonly page: Page;
  readonly signUpLink: Locator;
  readonly signupUsernameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupPasswordInput: Locator;
  readonly getMyFreeChipsSubmit: Locator;
  readonly termsPanel: Locator;
  /** Scrollable inner wrapper for the terms body. */
  private readonly termsScrollContainer: Locator;
  readonly termsCheckbox: Locator;
  readonly continueButton: Locator;
  /** Welcome bonus lightbox shown after successful registration. */
  readonly welcomeGiftModal: Locator;
  constructor(page: Page) {
    this.page = page;
    this.signUpLink = page.getByRole("link", { name: /sign up/i }).first();
    this.signupUsernameInput = page.locator('[data-qa="signup_username"]');
    this.signupEmailInput = page.locator('[data-qa="signup_email"]');
    this.signupPasswordInput = page.locator('[data-qa="signup_password"]');
    this.getMyFreeChipsSubmit = page.locator('[data-qa="signup_submit_btn"]').filter({
      hasText: /get my free chips/i,
    });
    this.termsPanel = page.locator('[data-qa="terms-and-conditions"]');
    this.termsScrollContainer = this.termsPanel.locator("div[class*='termsWrap']").first();
    this.termsCheckbox = page.locator('[data-qa="signup_checkbox"]');
    this.continueButton = page.getByRole("button", { name: /^Continue$/i });
    this.welcomeGiftModal = page.locator('[data-qa="welcome-gift"]');
  }

  /** Asserts the post-registration welcome bonus modal is visible. */
  async expectWelcomeGiftModalVisible(): Promise<void> {
    await expect(
      this.welcomeGiftModal,
      "Welcome gift modal should appear after successful registration"
    ).toBeVisible();
  }

  async register(user: NewUser): Promise<NewUser> {
    await this.page.goto("/");
    await this.signUpLink.click();
    await expect(this.signupUsernameInput).toBeVisible();
    await this.signupUsernameInput.fill(user.username);
    await this.signupEmailInput.fill(user.email);
    await this.signupPasswordInput.click();
    await this.signupPasswordInput.fill(user.password);
    await this.signupPasswordInput.evaluate((el: HTMLElement) => el.blur());
    await expect(this.getMyFreeChipsSubmit).toBeEnabled();
    await this.getMyFreeChipsSubmit.click();
    await expect(this.termsPanel).toBeVisible();
    await this.termsScrollContainer.evaluate((el: HTMLElement) => {
      el.scrollTop = el.scrollHeight;
    });
    await expect(
      this.termsCheckbox,
      "Terms checkbox should become visible after scrolling the terms panel"
    ).toBeVisible();
    await this.termsCheckbox.check();
    await acceptCookiesIfPresent(this.page);
    await this.continueButton.click();
    await this.page.waitForURL(/registrationSuccess=true/, { waitUntil: "load" });
    return user;
  }
}
