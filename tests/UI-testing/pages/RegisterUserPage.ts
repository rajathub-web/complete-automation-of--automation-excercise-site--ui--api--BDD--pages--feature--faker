import { expect, type Page } from "@playwright/test";
import type { RegistrationDetails } from "../../config/helpers/testData.js";

export type { RegistrationDetails } from "../../config/helpers/testData.js";

export class RegisterUserPage {
  constructor(private readonly page: Page) {}

  async gotoHome(): Promise<void> {
    await this.page.goto("/");
  }

  async expectHomeVisible(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "AutomationExercise" }).first(),
    ).toBeVisible();
  }

  async openSignupLogin(): Promise<void> {
    await this.page.getByRole("link", { name: /Signup \/ Login/ }).click();
  }

  async expectNewUserSignupVisible(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "New User Signup!" }),
    ).toBeVisible();
  }

  async signup(name: string, email: string): Promise<void> {
    await this.page.locator('[data-qa="signup-name"]').fill(name);
    await this.page.locator('[data-qa="signup-email"]').fill(email);
    await this.page.locator('[data-qa="signup-button"]').click();
  }

  async isAccountInformationVisible(): Promise<boolean> {
    return this.page
      .getByRole("heading", { name: "ENTER ACCOUNT INFORMATION" })
      .isVisible();
  }

  async fillAccountInformation(details: RegistrationDetails): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "ENTER ACCOUNT INFORMATION" }),
    ).toBeVisible();

    await this.page.locator("#id_gender1").check();
    await this.page.locator('[data-qa="name"]').fill(details.name);
    await this.page.locator('[data-qa="password"]').fill(details.password);
    await this.page.locator('[data-qa="days"]').selectOption(
      String(details.birthDate.getDate()),
    );
    await this.page.locator('[data-qa="months"]').selectOption(
      String(details.birthDate.getMonth() + 1),
    );
    await this.page.locator('[data-qa="years"]').selectOption(
      String(details.birthDate.getFullYear()),
    );
    await this.page.locator("#newsletter").check();
    await this.page.locator("#optin").check();
    await this.page.locator('[data-qa="first_name"]').fill(details.firstName);
    await this.page.locator('[data-qa="last_name"]').fill(details.lastName);
    await this.page.locator('[data-qa="company"]').fill(details.company);
    await this.page.locator('[data-qa="address"]').fill(details.address);
    await this.page.locator('[data-qa="address2"]').fill(details.address2);
    await this.page.locator('[data-qa="country"]').selectOption({
      label: details.country,
    });
    await this.page.locator('[data-qa="state"]').fill(details.state);
    await this.page.locator('[data-qa="city"]').fill(details.city);
    await this.page.locator('[data-qa="zipcode"]').fill(details.zipcode);
    await this.page.locator('[data-qa="mobile_number"]').fill(
      details.mobileNumber,
    );
  }

  async createAccount(): Promise<void> {
    await this.page.locator('[data-qa="create-account"]').click();
  }

  async register(details: RegistrationDetails): Promise<void> {
    await this.expectNewUserSignupVisible();
    await this.signup(details.name, details.email);
    await this.fillAccountInformation(details);
    await this.createAccount();
    await this.expectAccountCreated();
    await this.continueAfterAccountCreated();
    await this.expectLoggedInAs(details.name);
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.locator('[data-qa="login-email"]').fill(email);
    await this.page.locator('[data-qa="login-password"]').fill(password);
    await this.page.locator('[data-qa="login-button"]').click();
  }

  async ensureAccountDeleted(email: string, password: string): Promise<void> {
    const deleteAccountLink = this.page.getByRole("link", {
      name: "Delete Account",
    });

    if (!(await deleteAccountLink.isVisible())) {
      await this.page.goto("/login");
      await this.login(email, password);
    }

    await this.deleteAccount();
    await this.expectAccountDeleted();
  }

  async expectAccountCreated(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "ACCOUNT CREATED!" }),
    ).toBeVisible();
  }

  async continueAfterAccountCreated(): Promise<void> {
    await this.page.locator('[data-qa="continue-button"]').click();
  }

  async expectLoggedInAs(username: string): Promise<void> {
    await expect(this.page.locator("#header")).toContainText(
      `Logged in as ${username}`,
    );
  }

  async deleteAccount(): Promise<void> {
    await this.page.getByRole("link", { name: "Delete Account" }).click();
  }

  async expectAccountDeleted(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "ACCOUNT DELETED!" }),
    ).toBeVisible();
  }

  async continueAfterAccountDeleted(): Promise<void> {
    await this.page.locator('[data-qa="continue-button"]').click();
  }
}
