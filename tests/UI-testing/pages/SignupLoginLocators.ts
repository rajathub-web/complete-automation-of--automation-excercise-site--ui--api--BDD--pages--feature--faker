import type { Locator, Page } from "@playwright/test";

export class SignupLoginLocators {
  readonly newUserSignupHeading: Locator;
  readonly signupName: Locator;
  readonly signupEmail: Locator;
  readonly signupButton: Locator;
  readonly existingEmailError: Locator;

  constructor(page: Page) {
    this.newUserSignupHeading = page.getByRole("heading", {
      name: "New User Signup!",
    });
    this.signupName = page.locator('[data-qa="signup-name"]');
    this.signupEmail = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.existingEmailError = page.getByText(
      "Email Address already exist!",
      { exact: true },
    );
  }
}
