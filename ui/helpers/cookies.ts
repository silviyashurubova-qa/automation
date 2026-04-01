import { expect, type Page } from "@playwright/test";

export async function acceptCookiesIfPresent(page: Page): Promise<void> {
  const accept = page.locator("#onetrust-accept-btn-handler");
  expect(accept).toBeVisible();
  await accept.click();
}
