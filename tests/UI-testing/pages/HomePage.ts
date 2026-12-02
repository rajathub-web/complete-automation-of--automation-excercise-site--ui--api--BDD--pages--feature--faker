import { expect, type Page } from "@playwright/test";

export class HomePage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  async expectVisible(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "AutomationExercise" }).first(),
    ).toBeVisible();
  }

  async openContactUs(): Promise<void> {
    await this.page.getByRole("link", { name: /Contact us/i }).click();
  }

  async openTestCases(): Promise<void> {
    await this.page.getByRole("link", { name: "Test Cases", exact: true }).click();
  }

  async openProducts(): Promise<void> {
    await this.page.getByRole("link", { name: "Products" }).click();
  }

  async openCart(): Promise<void> {
    await this.page.locator('#header a[href="/view_cart"]').click();
  }

  async openSignupLogin(): Promise<void> {
    await this.page.getByRole("link", { name: /Signup \/ Login/ }).click();
  }

  async openSubscription(): Promise<void> {
    await this.page.locator("#footer").scrollIntoViewIfNeeded();
    await expect(
      this.page.getByRole("heading", { name: /Subscription/i }),
    ).toBeVisible();
  }

  async subscribe(email: string): Promise<void> {
    await this.page.locator("#susbscribe_email").fill(email);
    await this.page.locator("#subscribe").click();
    await expect(
      this.page.getByText("You have been successfully subscribed!", {
        exact: true,
      }),
    ).toBeVisible();
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight),
    );
  }

  async scrollToTopWithArrow(): Promise<void> {
    await this.page.locator("#scrollUp").click();
  }

  async scrollToTopWithoutArrow(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async expectHeroInViewport(): Promise<void> {
    await expect(
      this.page.getByText(
        "Full-Fledged practice website for Automation Engineers",
      ).first(),
    ).toBeInViewport();
  }

  async addRecommendedProductToCart(): Promise<void> {
    const product = this.page
      .locator("#recommended-item-carousel .product-image-wrapper")
      .first();
    await product.scrollIntoViewIfNeeded();
    await product.hover();
    await product.locator(".add-to-cart").last().click();
    await expect(this.page.locator("#cartModal")).toBeVisible();
  }
}
