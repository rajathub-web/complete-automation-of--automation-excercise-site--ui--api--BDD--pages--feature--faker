import { expect, type Page } from "@playwright/test";
import type { RegistrationDetails } from "../../config/helpers/testData.js";

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async expectDetailsVisible(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "Address Details" }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("heading", { name: "Review Your Order" }),
    ).toBeVisible();
  }

  async expectAddressesMatch(account: RegistrationDetails): Promise<void> {
    const delivery = this.page.locator("#address_delivery");
    const billing = this.page.locator("#address_invoice");

    for (const address of [delivery, billing]) {
      await expect(address).toContainText(account.name);
      await expect(address).toContainText(account.company);
      await expect(address).toContainText(account.address);
      await expect(address).toContainText(account.city);
      await expect(address).toContainText(account.state);
      await expect(address).toContainText(account.zipcode);
      await expect(address).toContainText(account.country);
      await expect(address).toContainText(account.mobileNumber);
    }
  }

  async placeOrder(comment: string): Promise<void> {
    await this.page.locator('textarea[name="message"]').fill(comment);
    await this.page.getByRole("link", { name: "Place Order" }).click();
  }

  async pay(details: {
    nameOnCard: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
  }): Promise<void> {
    await this.page.locator('[data-qa="name-on-card"]').fill(details.nameOnCard);
    await this.page.locator('[data-qa="card-number"]').fill(details.cardNumber);
    await this.page.locator('[data-qa="cvc"]').fill(details.cvc);
    await this.page.locator('[data-qa="expiry-month"]').fill(details.expiryMonth);
    await this.page.locator('[data-qa="expiry-year"]').fill(details.expiryYear);
    await this.page.locator('[data-qa="pay-button"]').click();
  }

  async expectOrderSuccess(): Promise<void> {
    await expect(
      this.page.getByText("Congratulations! Your order has been confirmed!", {
        exact: true,
      }),
    ).toBeVisible();
  }

  async downloadInvoice(): Promise<void> {
    const downloadPromise = this.page.waitForEvent("download");
    await this.page.getByRole("link", { name: "Download Invoice" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/invoice/i);
  }

  async continueAfterOrder(): Promise<void> {
    await this.page.locator('[data-qa="continue-button"]').click();
  }
}
