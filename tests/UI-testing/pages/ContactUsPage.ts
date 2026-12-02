import { expect, type Page } from "@playwright/test";

export class ContactUsPage {
  constructor(private readonly page: Page) {}

  async expectVisible(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "Get In Touch" }),
    ).toBeVisible();
  }

  async fillForm(details: {
    name: string;
    email: string;
    subject: string;
    message: string;
    filePath: string;
  }): Promise<void> {
    await this.page.locator('[data-qa="name"]').fill(details.name);
    await this.page.locator('[data-qa="email"]').fill(details.email);
    await this.page.locator('[data-qa="subject"]').fill(details.subject);
    await this.page.locator('[data-qa="message"]').fill(details.message);
    await this.page.locator('input[name="upload_file"]').setInputFiles(
      details.filePath,
    );
  }

  async submit(): Promise<void> {
    await this.page.locator('[data-qa="submit-button"]').click();
  }

  async expectSuccess(): Promise<void> {
    const successMessage = this.page.locator(".status.alert-success");
    await expect(successMessage).toBeVisible();
    await expect(successMessage).toHaveText(
      "Success! Your details have been submitted successfully.",
    );
  }

  async returnHome(): Promise<void> {
    await this.page
      .locator("#form-section")
      .getByRole("link", { name: "Home" })
      .click();
  }
}
