import { test } from "../../config/fixtures/fixtures.js";
import { faker } from "@faker-js/faker";

test("rejects signup with an existing email address", async ({
  homePage,
  signupLoginPage,
  registeredAccount,
}) => {
  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openSignupLogin();
  await signupLoginPage.expectNewUserSignupVisible();
  await signupLoginPage.signup(faker.person.fullName(), registeredAccount.email);
  await signupLoginPage.expectExistingEmailError();
});
