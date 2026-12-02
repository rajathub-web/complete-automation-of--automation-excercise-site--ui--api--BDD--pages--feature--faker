import { expect, test } from "@playwright/test";
import { AutomationExerciseApi } from "../../API/pages/AutomationExerciseApi.js";
import { createRegistrationDetails } from "../../config/helpers/testData.js";
import { RegisterUserPage } from "../pages/RegisterUserPage.js";

test("register and delete a generated user account", async ({
  page,
  request,
}) => {
  const account = createRegistrationDetails();
  const registerUserPage = new RegisterUserPage(page);
  const api = new AutomationExerciseApi(request);
  let accountCreationSubmitted = false;

  try {
    await registerUserPage.gotoHome();
    await registerUserPage.expectHomeVisible();
    await registerUserPage.openSignupLogin();
    await registerUserPage.expectNewUserSignupVisible();
    await registerUserPage.signup(account.name, account.email);
    await registerUserPage.fillAccountInformation(account);
    accountCreationSubmitted = true;
    await registerUserPage.createAccount();
    await registerUserPage.expectAccountCreated();
    await registerUserPage.continueAfterAccountCreated();
    await registerUserPage.expectLoggedInAs(account.name);
  } finally {
    if (accountCreationSubmitted) {
      const deletion = await api.deleteAccount(account);
      if (deletion.responseCode === 200) {
        expect(deletion.message).toBe("Account deleted!");
      } else {
        expect(deletion.responseCode).toBe(404);
      }
    }
  }
});
