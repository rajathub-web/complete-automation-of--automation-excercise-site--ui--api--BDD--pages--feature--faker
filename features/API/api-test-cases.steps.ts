import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { createRegistrationDetails } from "../../tests/config/helpers/testData.js";
import type { ApiPayload } from "../../tests/API/pages/AutomationExerciseApi.js";
import {
  expectAccountDetails,
  expectBrandList,
  expectProductList,
} from "../../tests/API/helpers/apiAssertions.js";
import { PlaywrightWorld } from "../support/world.js";

function expectApiResponse(this: PlaywrightWorld): ApiPayload {
  if (!this.apiResponse) {
    throw new Error("No API response has been captured for this scenario.");
  }
  return this.apiResponse;
}

Given(
  "I have a temporary API account",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiAccount = createRegistrationDetails();
    this.apiResponse = await this.api.createAccount(this.apiAccount);
    this.apiAccountCleanupRequired = this.apiResponse.responseCode === 201;
    this.apiAccountDeleted = false;
    expectApiResponse.call(this);
    expect(this.apiResponse?.responseCode).toBe(201);
    expect(this.apiResponse?.message).toBe("User created!");
  },
);

When(
  "I request all products",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.getProducts();
  },
);

When(
  "I submit POST to the products list",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.postProducts();
  },
);

When(
  "I request all brands",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.getBrands();
  },
);

When(
  "I submit PUT to the brands list",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.putBrands();
  },
);

When(
  "I search products for {string}",
  async function (this: PlaywrightWorld, term: string) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.searchProducts(term);
  },
);

When(
  "I search products without a search term",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.searchProducts();
  },
);

When(
  "I verify login with the temporary API account",
  async function (this: PlaywrightWorld) {
    if (!this.api || !this.apiAccount) {
      throw new Error("The temporary API account is not available.");
    }
    this.apiResponse = await this.api.verifyLogin({
      email: this.apiAccount.email,
      password: this.apiAccount.password,
    });
  },
);

When(
  "I verify login without an email",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.verifyLogin({
      password: faker.internet.password(),
    });
  },
);

When(
  "I submit DELETE to login verification",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.deleteVerifyLogin();
  },
);

When(
  "I verify login with invalid credentials",
  async function (this: PlaywrightWorld) {
    if (!this.api) {
      throw new Error("The API client was not initialized for this scenario.");
    }
    this.apiResponse = await this.api.verifyLogin({
      email: `missing-${faker.string.uuid()}@example.com`,
      password: faker.internet.password(),
    });
  },
);

When(
  "I delete the temporary API account",
  async function (this: PlaywrightWorld) {
    if (!this.api || !this.apiAccount) {
      throw new Error("The temporary API account is not available.");
    }
    this.apiResponse = await this.api.deleteAccount(this.apiAccount);
    if (this.apiResponse.responseCode === 200) {
      this.apiAccountDeleted = true;
    }
  },
);

When(
  "I verify the deleted API account is rejected by login",
  async function (this: PlaywrightWorld) {
    if (!this.api || !this.apiAccount) {
      throw new Error("The temporary API account is not available.");
    }
    this.apiResponse = await this.api.verifyLogin({
      email: this.apiAccount.email,
      password: this.apiAccount.password,
    });
  },
);

When(
  "I update the temporary API account",
  async function (this: PlaywrightWorld) {
    if (!this.api || !this.apiAccount) {
      throw new Error("The temporary API account is not available.");
    }
    this.apiResponse = await this.api.updateAccount(this.apiAccount, {
      name: `Updated ${this.apiAccount.name}`,
      company: `Updated ${this.apiAccount.company}`,
    });
  },
);

When(
  "I request user details for the temporary API account",
  async function (this: PlaywrightWorld) {
    if (!this.api || !this.apiAccount) {
      throw new Error("The temporary API account is not available.");
    }
    this.apiResponse = await this.api.getUserDetailByEmail(
      this.apiAccount.email,
    );
  },
);

Then(
  "the API response code is {int}",
  async function (this: PlaywrightWorld, code: number) {
    expect(expectApiResponse.call(this).responseCode).toBe(code);
  },
);

Then(
  "the API response message is {string}",
  async function (this: PlaywrightWorld, message: string) {
    expect(expectApiResponse.call(this).message).toBe(message);
  },
);

Then(
  "each product has an id, name, price, and brand",
  async function (this: PlaywrightWorld) {
    expectProductList(expectApiResponse.call(this));
  },
);

Then(
  "each brand has an id and name",
  async function (this: PlaywrightWorld) {
    expectBrandList(expectApiResponse.call(this));
  },
);

Then(
  "the API account details match the generated account",
  async function (this: PlaywrightWorld) {
    if (!this.api || !this.apiAccount) {
      throw new Error("The temporary API account is not available.");
    }
    expectAccountDetails(
      await this.api.getUserDetailByEmail(this.apiAccount.email),
      this.apiAccount,
    );
  },
);

Then(
  "the updated API account details are persisted",
  async function (this: PlaywrightWorld) {
    if (!this.api || !this.apiAccount) {
      throw new Error("The temporary API account is not available.");
    }
    expectAccountDetails(
      await this.api.getUserDetailByEmail(this.apiAccount.email),
      {
        ...this.apiAccount,
        name: `Updated ${this.apiAccount.name}`,
        company: `Updated ${this.apiAccount.company}`,
      },
    );
  },
);

Then(
  "the response user details match the temporary API account",
  async function (this: PlaywrightWorld) {
    if (!this.apiAccount) {
      throw new Error("The temporary API account is not available.");
    }
    expectAccountDetails(expectApiResponse.call(this), this.apiAccount);
  },
);
