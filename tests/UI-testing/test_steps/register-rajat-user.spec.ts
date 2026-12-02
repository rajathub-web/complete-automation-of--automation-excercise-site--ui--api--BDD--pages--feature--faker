import { expect, test } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { accountCredentials } from "../../../envconfig.js";
import { RegisterUserPage } from "../pages/RegisterUserPage.js";

test.use({ trace: "off" });

test("register or log in to the persistent Rajat account", async ({ page }) => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const account = {
    ...accountCredentials,
    birthDate: faker.date.birthdate({ min: 18, max: 65, mode: "age" }),
    firstName,
    lastName,
    company: faker.company.name(),
    address: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: "United States",
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.location.zipCode(),
    mobileNumber: faker.string.numeric(10),
  };
  const registerUserPage = new RegisterUserPage(page);

  await registerUserPage.gotoHome();
  await registerUserPage.expectHomeVisible();
  await registerUserPage.openSignupLogin();
  await registerUserPage.expectNewUserSignupVisible();
  await registerUserPage.signup(account.name, account.email);

  if (await registerUserPage.isAccountInformationVisible()) {
    await registerUserPage.fillAccountInformation(account);
    await registerUserPage.createAccount();
    await registerUserPage.expectAccountCreated();
    await registerUserPage.continueAfterAccountCreated();
  } else {
    await expect(
      page.getByText("Email Address already exist!", { exact: true }),
    ).toBeVisible();
    await registerUserPage.login(account.email, account.password);
  }

  await registerUserPage.expectLoggedInAs(account.name);
});
