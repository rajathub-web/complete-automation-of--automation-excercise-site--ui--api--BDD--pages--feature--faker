import { expect, type Page } from "@playwright/test";
import { SignupLoginLocators } from "./SignupLoginLocators.js";

export class SignupLoginPage {
  readonly locators: SignupLoginLocators;

  constructor(private readonly page: Page) {
    this.locators = new SignupLoginLocators(page);
  }

  async expectNewUserSignupVisible(): Promise<void> {
    await expect(this.locators.newUserSignupHeading).toBeVisible();
  }

  async signup(name: string, email: string): Promise<void> {
    await this.locators.signupName.fill(name);
    await this.locators.signupEmail.fill(email);
    await this.locators.signupButton.click();
  }

  async expectExistingEmailError(): Promise<void> {
    await expect(this.locators.existingEmailError).toBeVisible();
  }
}
