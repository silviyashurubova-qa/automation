import { defineConfig, devices } from "@playwright/test";

const baseURL =
  process.env.BASE_URL ?? "https://jackentertainment.lv-stg.gameaccount.com";

export default defineConfig({
  testDir: "./tests",
  /** 0 = disable Playwright’s default 30s per-test limit (long flows). */
  timeout: 0,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    viewport: { width: 1920, height: 1080 },
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    locale: "lv-LV",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
