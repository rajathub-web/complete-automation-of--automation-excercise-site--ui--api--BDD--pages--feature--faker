import { expect, test } from "@playwright/test";
import { faker } from "@faker-js/faker";

test("shows an error for an unregistered email and incorrect password", async ({
  page,
}) => {
  const email = `unknown-${faker.string.uuid()}@example.com`;
  const password = faker.internet.password({ length: 16 });

  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "AutomationExercise" }).first(),
  ).toBeVisible();

  await page.getByRole("link", { name: /Signup \/ Login/ }).click();
  await expect(
    page.getByRole("heading", { name: "Login to your account" }),
  ).toBeVisible();

  await page.locator('[data-qa="login-email"]').fill(email);
  await page.locator('[data-qa="login-password"]').fill(password);
  await page.locator('[data-qa="login-button"]').click();

  await expect(
    page.getByText("Your email or password is incorrect!", { exact: true }),
  ).toBeVisible();
});
