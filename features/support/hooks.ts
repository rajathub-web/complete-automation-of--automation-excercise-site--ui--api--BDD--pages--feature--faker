import {
  After,
  Before,
  Status,
  setDefaultTimeout,
} from "@cucumber/cucumber";
import { randomUUID } from "node:crypto";
import { readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  chromium,
  expect,
  request as playwrightRequest,
} from "@playwright/test";
import { AutomationExerciseApi } from "../../tests/API/pages/AutomationExerciseApi.js";
import { CartPage } from "../../tests/UI-testing/pages/CartPage.js";
import { CheckoutPage } from "../../tests/UI-testing/pages/CheckoutPage.js";
import { ContactUsPage } from "../../tests/UI-testing/pages/ContactUsPage.js";
import { HomePage } from "../../tests/UI-testing/pages/HomePage.js";
import { ProductDetailsPage } from "../../tests/UI-testing/pages/ProductDetailsPage.js";
import { ProductsPage } from "../../tests/UI-testing/pages/ProductsPage.js";
import { RegisterUserPage } from "../../tests/UI-testing/pages/RegisterUserPage.js";
import { SignupLoginPage } from "../../tests/UI-testing/pages/SignupLoginPage.js";
import { PlaywrightWorld } from "./world.js";

setDefaultTimeout(120_000);

Before({ tags: "not @api" }, async function (this: PlaywrightWorld) {
  this.browser = await chromium.launch();
  this.context = await this.browser.newContext({ baseURL: this.baseURL });
  await this.context.tracing.start({ screenshots: true, snapshots: true });
  this.tracingStarted = true;
  this.page = await this.context.newPage();
  this.testDataApiRequest = await playwrightRequest.newContext({
    baseURL: this.baseURL,
  });
  this.testDataApi = new AutomationExerciseApi(this.testDataApiRequest);
  this.cartPage = new CartPage(this.page);
  this.checkoutPage = new CheckoutPage(this.page);
  this.contactUsPage = new ContactUsPage(this.page);
  this.homePage = new HomePage(this.page);
  this.productDetailsPage = new ProductDetailsPage(this.page);
  this.productsPage = new ProductsPage(this.page);
  this.registerUserPage = new RegisterUserPage(this.page);
  this.signupLoginPage = new SignupLoginPage(this.page);
});

After({ tags: "not @api" }, async function (
  this: PlaywrightWorld,
  { result },
) {
  const failed = result?.status === Status.FAILED;

  try {
    if (failed && this.page) {
      await this.attach(
        await this.page.screenshot({ fullPage: true }),
        "image/png",
      );
    }

    if (this.accountCleanupRequired && this.registrationDetails) {
      if (!this.testDataApi) {
        throw new Error("The test-data API client was not initialized.");
      }
      const deletion = await this.testDataApi.deleteAccount(
        this.registrationDetails,
      );
      expect(deletion.responseCode).toBe(200);
      expect(deletion.message).toBe("Account deleted!");
    }
  } finally {
    try {
      if (this.tracingStarted && this.context) {
        if (failed) {
          const tracePath = join(tmpdir(), `cucumber-${randomUUID()}.zip`);
          try {
            await this.context.tracing.stop({ path: tracePath });
            this.tracingStarted = false;
            await this.attach(await readFile(tracePath), "application/zip");
          } finally {
            await rm(tracePath, { force: true });
          }
        } else {
          await this.context.tracing.stop();
          this.tracingStarted = false;
        }
      }
    } finally {
      await this.testDataApiRequest?.dispose();
      if (this.context) {
        await this.context.close();
      }
      if (this.browser) {
        await this.browser.close();
      }
    }
  }
});

Before({ tags: "@api" }, async function (this: PlaywrightWorld) {
  this.apiRequest = await playwrightRequest.newContext({
    baseURL: this.baseURL,
  });
  this.api = new AutomationExerciseApi(this.apiRequest);
});

After({ tags: "@api" }, async function (this: PlaywrightWorld) {
  try {
    if (
      this.apiAccountCleanupRequired &&
      !this.apiAccountDeleted &&
      this.apiAccount &&
      this.api
    ) {
      const payload = await this.api.deleteAccount(this.apiAccount);
      expect(payload.responseCode).toBe(200);
      expect(payload.message).toBe("Account deleted!");
    }
  } finally {
    await this.apiRequest?.dispose();
  }
});
