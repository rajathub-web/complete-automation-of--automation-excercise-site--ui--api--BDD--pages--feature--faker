import { expect, test } from "@playwright/test";
import { faker } from "@faker-js/faker";
import {
  createRegistrationDetails,
  type RegistrationDetails,
} from "../../config/helpers/testData.js";
import {
  AutomationExerciseApi,
  type ApiPayload,
} from "../pages/AutomationExerciseApi.js";
import {
  expectAccountDetails,
  expectBrandList,
  expectProductList,
} from "../helpers/apiAssertions.js";

type ApiAccountFixture = {
  details: RegistrationDetails;
  markDeleted: () => void;
};

function expectApiResponse(
  payload: ApiPayload,
  code: number,
  message?: string,
): void {
  expect(payload.responseCode).toBe(code);
  if (message !== undefined) {
    expect(payload.message).toBe(message);
  }
}

const apiTest = test.extend<{ api: AutomationExerciseApi }>({
  api: async ({ request }, use) => {
    await use(new AutomationExerciseApi(request));
  },
});

const accountTest = apiTest.extend<{ apiAccount: ApiAccountFixture }>({
  apiAccount: async ({ api }, use) => {
    const details = createRegistrationDetails();
    const creation = await api.createAccount(details);
    const accountCreated = creation.responseCode === 201;
    let accountDeleted = false;

    try {
      expectApiResponse(creation, 201, "User created!");
      await use({
        details,
        markDeleted: () => {
          accountDeleted = true;
        },
      });
    } finally {
      if (accountCreated && !accountDeleted) {
        expectApiResponse(
          await api.deleteAccount(details),
          200,
          "Account deleted!",
        );
      }
    }
  },
});

apiTest("API 1: GET all products", async ({ api }) => {
  const products = await api.getProducts();
  expectApiResponse(products, 200);
  expectProductList(products);
});

apiTest("API 2: POST to all products is not supported", async ({ api }) => {
  expectApiResponse(
    await api.postProducts(),
    405,
    "This request method is not supported.",
  );
});

apiTest("API 3: GET all brands", async ({ api }) => {
  const brands = await api.getBrands();
  expectApiResponse(brands, 200);
  expectBrandList(brands);
});

apiTest("API 4: PUT to all brands is not supported", async ({ api }) => {
  expectApiResponse(
    await api.putBrands(),
    405,
    "This request method is not supported.",
  );
});

apiTest("API 5: POST search product with a search term", async ({ api }) => {
  const results = await api.searchProducts("top");
  expectApiResponse(results, 200);
  expectProductList(results);
});

apiTest("API 6: POST search product without the search parameter", async ({
  api,
}) => {
  expectApiResponse(
    await api.searchProducts(),
    400,
    "Bad request, search_product parameter is missing in POST request.",
  );
});

accountTest("API 7: POST verify login with valid credentials", async ({
  api,
  apiAccount,
}) => {
  expectApiResponse(
    await api.verifyLogin({
      email: apiAccount.details.email,
      password: apiAccount.details.password,
    }),
    200,
    "User exists!",
  );
});

apiTest("API 8: POST verify login without an email parameter", async ({
  api,
}) => {
  expectApiResponse(
    await api.verifyLogin({ password: faker.internet.password() }),
    400,
    "Bad request, email or password parameter is missing in POST request.",
  );
});

apiTest("API 9: DELETE verify login is not supported", async ({ api }) => {
  expectApiResponse(
    await api.deleteVerifyLogin(),
    405,
    "This request method is not supported.",
  );
});

apiTest("API 10: POST verify login with invalid credentials", async ({
  api,
}) => {
  expectApiResponse(
    await api.verifyLogin({
      email: `missing-${faker.string.uuid()}@example.com`,
      password: faker.internet.password(),
    }),
    404,
    "User not found!",
  );
});

apiTest("API 11: POST create a user account", async ({ api }) => {
  const details = createRegistrationDetails();
  const creation = await api.createAccount(details);

  try {
    expectApiResponse(creation, 201, "User created!");
    expectAccountDetails(
      await api.getUserDetailByEmail(details.email),
      details,
    );
  } finally {
    if (creation.responseCode === 201) {
      expectApiResponse(
        await api.deleteAccount(details),
        200,
        "Account deleted!",
      );
    }
  }
});

accountTest("API 12: DELETE a user account", async ({ api, apiAccount }) => {
  expectApiResponse(
    await api.deleteAccount(apiAccount.details),
    200,
    "Account deleted!",
  );
  apiAccount.markDeleted();
  expectApiResponse(
    await api.verifyLogin({
      email: apiAccount.details.email,
      password: apiAccount.details.password,
    }),
    404,
    "User not found!",
  );
});

accountTest("API 13: PUT update a user account", async ({ api, apiAccount }) => {
  expectApiResponse(
    await api.updateAccount(apiAccount.details, {
      name: `Updated ${apiAccount.details.name}`,
      company: `Updated ${apiAccount.details.company}`,
    }),
    200,
    "User updated!",
  );
  expectAccountDetails(
    await api.getUserDetailByEmail(apiAccount.details.email),
    {
      ...apiAccount.details,
      name: `Updated ${apiAccount.details.name}`,
      company: `Updated ${apiAccount.details.company}`,
    },
  );
});

accountTest("API 14: GET user details by email", async ({ api, apiAccount }) => {
  const details = await api.getUserDetailByEmail(apiAccount.details.email);
  expectApiResponse(details, 200);
  expectAccountDetails(details, apiAccount.details);
});
