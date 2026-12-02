import { test as base, expect } from "@playwright/test";
import { createRegistrationDetails } from "../helpers/testData.js";
import type { RegistrationDetails } from "../helpers/testData.js";
import { AutomationExerciseApi } from "../../API/pages/AutomationExerciseApi.js";
import { HomePage } from "../../UI-testing/pages/HomePage.js";
import { SignupLoginPage } from "../../UI-testing/pages/SignupLoginPage.js";

type TestFixtures = {
  homePage: HomePage;
  signupLoginPage: SignupLoginPage;
  registeredAccount: RegistrationDetails;
};

export const test = base.extend<TestFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  signupLoginPage: async ({ page }, use) => {
    await use(new SignupLoginPage(page));
  },
  registeredAccount: async ({ request }, use) => {
    const details = createRegistrationDetails();
    const api = new AutomationExerciseApi(request);
    const creation = await api.createAccount(details);
    const accountCreated = creation.responseCode === 201;

    try {
      expect(creation.responseCode).toBe(201);
      expect(creation.message).toBe("User created!");
      await use(details);
    } finally {
      if (accountCreated) {
        const deletion = await api.deleteAccount(details);
        expect(deletion.responseCode).toBe(200);
        expect(deletion.message).toBe("Account deleted!");
      }
    }
  },
});

export { expect } from "@playwright/test";
