import { expect, type Locator, type Page } from "@playwright/test";

export class CartPage {
  constructor(private readonly page: Page) {}

  private get rows(): Locator {
    return this.page.locator("#cart_info tbody tr");
  }

  rowForProduct(productId: string): Locator {
    return this.page.locator(`#product-${productId}`);
  }

  async expectVisible(): Promise<void> {
    await expect(this.page.locator("#cart_info")).toBeVisible();
  }

  async expectProductsVisible(productIds: string[]): Promise<void> {
    for (const productId of productIds) {
      await expect(this.rowForProduct(productId)).toBeVisible();
    }
  }

  async expectQuantity(productId: string, quantity: number): Promise<void> {
    const quantityControl = this.rowForProduct(productId).getByRole("button", {
      name: String(quantity),
      exact: true,
    });
    await expect(quantityControl).toBeVisible();
    await expect(quantityControl).toHaveText(String(quantity));
  }

  async expectPriceAndTotal(
    productId: string,
    price: string,
    total = price,
  ): Promise<void> {
    const row = this.rowForProduct(productId);
    await expect(row.locator(".cart_price")).toContainText(price);
    await expect(row.locator(".cart_total")).toContainText(total);
  }

  async removeProduct(productId: string): Promise<void> {
    await this.rowForProduct(productId)
      .locator(".cart_quantity_delete")
      .click();
    await expect(this.rowForProduct(productId)).toHaveCount(0);
  }

  async expectNoProducts(): Promise<void> {
    await expect(this.rows).toHaveCount(0);
  }

  async expectSubscriptionVisible(): Promise<void> {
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

  async proceedToCheckout(): Promise<void> {
    await this.page.locator(".check_out").click();
  }

  async expectGuestCheckoutModal(): Promise<void> {
    await expect(this.page.locator("#checkoutModal")).toBeVisible();
  }

  async registerOrLoginFromCheckout(): Promise<void> {
    await this.page
      .locator("#checkoutModal")
      .getByRole("link", { name: /Register \/ Login/ })
      .click();
  }

  async expectRowsCount(count: number): Promise<void> {
    await expect(this.rows).toHaveCount(count);
  }
}
