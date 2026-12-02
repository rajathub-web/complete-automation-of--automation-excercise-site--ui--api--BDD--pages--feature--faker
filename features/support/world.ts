import { World, setWorldConstructor, type IWorldOptions } from "@cucumber/cucumber";
import {
  chromium,
  type APIRequestContext,
  type Browser,
  type BrowserContext,
  type Page,
} from "@playwright/test";
import type {
  ApiPayload,
  AutomationExerciseApi,
} from "../../tests/API/pages/AutomationExerciseApi.js";
import { CartPage } from "../../tests/UI-testing/pages/CartPage.js";
import { CheckoutPage } from "../../tests/UI-testing/pages/CheckoutPage.js";
import { ContactUsPage } from "../../tests/UI-testing/pages/ContactUsPage.js";
import { HomePage } from "../../tests/UI-testing/pages/HomePage.js";
import { ProductDetailsPage } from "../../tests/UI-testing/pages/ProductDetailsPage.js";
import { ProductsPage } from "../../tests/UI-testing/pages/ProductsPage.js";
import { RegisterUserPage } from "../../tests/UI-testing/pages/RegisterUserPage.js";
import type { RegistrationDetails } from "../../tests/config/helpers/testData.js";
import { SignupLoginPage } from "../../tests/UI-testing/pages/SignupLoginPage.js";
import { baseURL } from "../../tests/config/testConfig.js";

export class PlaywrightWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;
  contactUsPage!: ContactUsPage;
  homePage!: HomePage;
  productDetailsPage!: ProductDetailsPage;
  productsPage!: ProductsPage;
  registerUserPage!: RegisterUserPage;
  signupLoginPage!: SignupLoginPage;
  readonly baseURL: string;
  api?: AutomationExerciseApi;
  apiRequest?: APIRequestContext;
  testDataApi?: AutomationExerciseApi;
  testDataApiRequest?: APIRequestContext;
  tracingStarted = false;
  apiResponse?: ApiPayload;
  apiAccount?: RegistrationDetails;
  apiAccountCleanupRequired = false;
  apiAccountDeleted = false;
  registrationDetails?: RegistrationDetails;
  accountCleanupRequired = false;
  searchedProductIds: string[] = [];

  constructor(options: IWorldOptions) {
    super(options);
    this.baseURL = baseURL;
  }
}

setWorldConstructor(PlaywrightWorld);
