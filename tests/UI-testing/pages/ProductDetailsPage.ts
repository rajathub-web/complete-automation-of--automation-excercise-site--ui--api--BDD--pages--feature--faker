import { expect, type Page } from "@playwright/test";

export class ProductDetailsPage {
  constructor(private readonly page: Page) {}

  async expectDetailsVisible(): Promise<void> {
    const details = this.page.locator(".product-information");
    await expect(details.locator("h2")).toBeVisible();
    await expect(details.getByText(/Category:/)).toBeVisible();
    await expect(details.getByText(/Availability:/)).toBeVisible();
    await expect(details.getByText(/Condition:/)).toBeVisible();
    await expect(details.getByText(/Brand:/)).toBeVisible();
    await expect(details.getByText(/Rs\./)).toBeVisible();
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.page.locator("#quantity").fill(String(quantity));
  }

  async addToCart(): Promise<void> {
    await this.page.locator(".product-information button.cart").click();
    await expect(this.page.locator("#cartModal")).toBeVisible();
  }

  async expectReviewFormVisible(): Promise<void> {
    await expect(
      this.page.getByText("Write Your Review", { exact: true }),
    ).toBeVisible();
  }

  async submitReview(details: {
    name: string;
    email: string;
    review: string;
  }): Promise<void> {
    await this.page.locator("#name").fill(details.name);
    await this.page.locator("#email").fill(details.email);
    await this.page.locator("#review").fill(details.review);
    await this.page.locator("#button-review").click();
  }

  async expectReviewSuccess(): Promise<void> {
    await expect(
      this.page.getByText("Thank you for your review.", { exact: true }),
    ).toBeVisible();
  }
}
