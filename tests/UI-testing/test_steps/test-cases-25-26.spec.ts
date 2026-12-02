import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/HomePage.js";

test("Test Case 25: Verify Scroll Up using Arrow button", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.scrollToBottom();
  await expect(
    page.getByRole("heading", { name: /Subscription/i }),
  ).toBeInViewport();
  await homePage.scrollToTopWithArrow();
  await homePage.expectHeroInViewport();
});

test("Test Case 26: Verify Scroll Up without Arrow button", async ({
  page,
}) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.scrollToBottom();
  await expect(
    page.getByRole("heading", { name: /Subscription/i }),
  ).toBeInViewport();
  await homePage.scrollToTopWithoutArrow();
  await homePage.expectHeroInViewport();
});
