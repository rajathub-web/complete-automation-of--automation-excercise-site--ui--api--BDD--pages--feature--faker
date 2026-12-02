import { expect, test } from "../../config/fixtures/fixtures.js";

test("logs out a temporary registered account", async ({
  page,
  registeredAccount,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "AutomationExercise" }).first(),
  ).toBeVisible();

  await page.getByRole("link", { name: /Signup \/ Login/ }).click();
  await expect(
    page.getByRole("heading", { name: "Login to your account" }),
  ).toBeVisible();

  await page
    .locator('[data-qa="login-email"]')
    .fill(registeredAccount.email);
  await page
    .locator('[data-qa="login-password"]')
    .fill(registeredAccount.password);
  await page.locator('[data-qa="login-button"]').click();

  await expect(page.locator("#header")).toContainText(
    `Logged in as ${registeredAccount.name}`,
  );
  await page.getByRole("link", { name: "Logout" }).click();

  await expect(page).toHaveURL(/\/login\/?$/);
  await expect(
    page.getByRole("heading", { name: "Login to your account" }),
  ).toBeVisible();
});
