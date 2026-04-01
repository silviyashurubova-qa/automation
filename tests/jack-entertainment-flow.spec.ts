import { expect, test } from "@playwright/test";
import { LoginPage } from "../ui/pages/LoginPage";
import { RegistrationPage } from "../ui/pages/RegistrationPage";
import { buildNewUser } from "../test-data/new-user";

test.describe("Register, check welcome bonus, and login", () => {
  test("Register, check welcome bonus, and login", async ({ page }) => {
    const newUser = buildNewUser();
    const registration = new RegistrationPage(page);
    const login = new LoginPage(page);

    await test.step("Register", async () => {
      await registration.register(newUser);
    });

    await test.step("Welcome bonus", async () => {
      await registration.expectWelcomeGiftModalVisible();
    });

    await test.step("Login", async () => {
      await page.context().clearCookies();
      await login.goto();
      await login.loginWithEmailOrUsername(newUser.email, newUser.password);
    });
  });
});
