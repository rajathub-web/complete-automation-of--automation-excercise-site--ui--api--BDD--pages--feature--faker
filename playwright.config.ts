import { defineConfig, devices } from "@playwright/test";
import { baseURL } from "./tests/config/testConfig.js";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [["html", { outputFolder: "playwright-report", open: "never" }]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      testMatch: "**/UI-testing/test_steps/**/*.spec.ts",
      testIgnore: ["**/register-rajat-user.spec.ts"],
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      testMatch: "**/UI-testing/test_steps/**/*.spec.ts",
      testIgnore: ["**/register-rajat-user.spec.ts"],
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      testMatch: "**/UI-testing/test_steps/**/*.spec.ts",
      testIgnore: ["**/register-rajat-user.spec.ts"],
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "api",
      fullyParallel: false,
      testMatch: "**/API/test_steps/**/*.spec.ts",
    },
  ],
});
