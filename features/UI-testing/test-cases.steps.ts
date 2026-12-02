import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { resolve } from "node:path";
import {
  createPaymentDetails,
  createRegistrationDetails,
} from "../../tests/config/helpers/testData.js";
import { PlaywrightWorld } from "../support/world.js";

Given(
  "I am on the Automation Exercise home page",
  async function (this: PlaywrightWorld) {
    await this.page.goto(this.baseURL);
    await this.homePage.expectVisible();
  },
);

Given(
  "a temporary test account is registered",
  async function (this: PlaywrightWorld) {
    if (!this.testDataApi) {
      throw new Error("The test-data API client was not initialized.");
    }
    const details = createRegistrationDetails();
    this.registrationDetails = details;
    const creation = await this.testDataApi.createAccount(details);
    this.accountCleanupRequired = creation.responseCode === 201;
    expect(creation.responseCode).toBe(201);
    expect(creation.message).toBe("User created!");
  },
);

Given(
  "the Automation Exercise home page is open",
  async function (this: PlaywrightWorld) {
    await this.page.goto(this.baseURL);
    await this.homePage.expectVisible();
  },
);

When(
  "I open the signup and login page",
  async function (this: PlaywrightWorld) {
    await this.homePage.openSignupLogin();
  },
);

Then("I see the new user signup form", async function (this: PlaywrightWorld) {
  await this.signupLoginPage.expectNewUserSignupVisible();
});

When(
  "I submit a new name with the temporary account email",
  async function (this: PlaywrightWorld) {
    if (!this.registrationDetails) {
      throw new Error("The temporary account was not registered.");
    }
    await this.signupLoginPage.signup(
      faker.person.fullName(),
      this.registrationDetails.email,
    );
  },
);

Then("I see the existing email error", async function (this: PlaywrightWorld) {
  await this.signupLoginPage.expectExistingEmailError();
});

When(
  "I open the Contact Us page",
  async function (this: PlaywrightWorld) {
    await this.homePage.openContactUs();
    await this.page.reload();
    await this.contactUsPage.expectVisible();
  },
);

When(
  "I submit a valid contact form with an attachment",
  async function (this: PlaywrightWorld) {
    await this.contactUsPage.fillForm({
      name: faker.person.fullName(),
      email: `contact-${faker.string.uuid()}@example.com`,
      subject: faker.lorem.sentence(),
      message: faker.lorem.paragraph(),
      filePath: resolve("tests", "config", "fixtures", "contact-upload.txt"),
    });
    const dialogHandled = this.page
      .waitForEvent("dialog")
      .then((dialog) => dialog.accept());
    await this.contactUsPage.submit();
    await dialogHandled;
  },
);

Then(
  "the contact form submission is successful",
  async function (this: PlaywrightWorld) {
    await this.contactUsPage.expectSuccess();
  },
);

When("I return to the home page", async function (this: PlaywrightWorld) {
  await this.contactUsPage.returnHome();
});

Then("the home page is visible", async function (this: PlaywrightWorld) {
  await this.homePage.expectVisible();
});

When("I open the Test Cases page", async function (this: PlaywrightWorld) {
  await this.homePage.openTestCases();
});

Then("the Test Cases page is displayed", async function (this: PlaywrightWorld) {
  await expect(this.page).toHaveURL(/\/test_cases\/?$/);
  await expect(
    this.page.getByRole("heading", { name: "Test Cases", exact: true }),
  ).toBeVisible();
});

When("I open the Products page", async function (this: PlaywrightWorld) {
  await this.homePage.openProducts();
});

Then("all products are displayed", async function (this: PlaywrightWorld) {
  await this.productsPage.expectAllProductsVisible();
});

When(
  "I open the first product in the catalog",
  async function (this: PlaywrightWorld) {
    await this.productsPage.viewFirstProduct();
  },
);

When(
  "I open the first product from the home page",
  async function (this: PlaywrightWorld) {
    await this.page
      .locator(".features_items .product-image-wrapper")
      .first()
      .getByRole("link", { name: "View Product" })
      .click();
  },
);

Then("product details are displayed", async function (this: PlaywrightWorld) {
  await this.productDetailsPage.expectDetailsVisible();
});

When(
  "I search for {string}",
  async function (this: PlaywrightWorld, term: string) {
    await this.productsPage.search(term);
  },
);

Then(
  "matching products are displayed",
  async function (this: PlaywrightWorld) {
    await this.productsPage.expectSearchedProductsVisible();
  },
);

When(
  "I subscribe from the home page",
  async function (this: PlaywrightWorld) {
    await this.homePage.openSubscription();
    await this.homePage.subscribe(
      `subscribe-${faker.string.uuid()}@example.com`,
    );
  },
);

When("I open the Cart page", async function (this: PlaywrightWorld) {
  await this.homePage.openCart();
  await this.cartPage.expectVisible();
});

Then(
  "the cart subscription form is visible",
  async function (this: PlaywrightWorld) {
    await this.cartPage.expectSubscriptionVisible();
  },
);

When(
  "I subscribe from the Cart page",
  async function (this: PlaywrightWorld) {
    await this.cartPage.subscribe(`cart-${faker.string.uuid()}@example.com`);
  },
);

When(
  "I browse the {string} category and its {string} subcategory",
  async function (this: PlaywrightWorld, category: string, subcategory: string) {
    await this.productsPage.categoryLink(category).click();
    await this.productsPage.categoryLink(subcategory).click();
  },
);

Then(
  "the {string} category products are displayed",
  async function (this: PlaywrightWorld, title: string) {
    await this.productsPage.expectCategoryVisible(title);
  },
);

Then(
  "the Brands section is displayed",
  async function (this: PlaywrightWorld) {
    await this.productsPage.expectBrandsVisible();
  },
);

When(
  "I browse the {string} brand",
  async function (this: PlaywrightWorld, name: string) {
    await this.productsPage.openBrand(name);
  },
);

Then(
  "products from the {string} brand are displayed",
  async function (this: PlaywrightWorld, name: string) {
    await this.productsPage.expectBrandVisible(name);
  },
);

When(
  "I add product {string} to the cart",
  async function (this: PlaywrightWorld, productId: string) {
    await this.productsPage.addProductToCart(productId);
  },
);

When(
  "I continue shopping from the cart dialog",
  async function (this: PlaywrightWorld) {
    await this.productsPage.continueShopping();
  },
);

When(
  "I open the cart from the add-to-cart dialog",
  async function (this: PlaywrightWorld) {
    await this.productsPage.viewCartFromModal();
    await this.cartPage.expectVisible();
  },
);

Then(
  "the cart contains products {string} and {string}",
  async function (
    this: PlaywrightWorld,
    firstProductId: string,
    secondProductId: string,
  ) {
    await this.cartPage.expectProductsVisible([
      firstProductId,
      secondProductId,
    ]);
  },
);

Then(
  "the cart contains product {string}",
  async function (this: PlaywrightWorld, productId: string) {
    await this.cartPage.expectProductsVisible([productId]);
  },
);

Then(
  "product {string} has price and total {string}",
  async function (
    this: PlaywrightWorld,
    productId: string,
    price: string,
  ) {
    await this.cartPage.expectPriceAndTotal(productId, price);
  },
);

Then(
  "product {string} has quantity {int}",
  async function (this: PlaywrightWorld, productId: string, quantity: number) {
    await this.cartPage.expectQuantity(productId, quantity);
  },
);

When(
  "I set the product quantity to {int} and add it to the cart",
  async function (this: PlaywrightWorld, quantity: number) {
    await this.productDetailsPage.setQuantity(quantity);
    await this.productDetailsPage.addToCart();
  },
);

Then(
  "product {string} is in the cart with quantity {int}",
  async function (
    this: PlaywrightWorld,
    productId: string,
    quantity: number,
  ) {
    await this.cartPage.expectProductsVisible([productId]);
    await this.cartPage.expectQuantity(productId, quantity);
  },
);

When(
  "I remove product {string} from the cart",
  async function (this: PlaywrightWorld, productId: string) {
    await this.cartPage.removeProduct(productId);
  },
);

Then("the cart is empty", async function (this: PlaywrightWorld) {
  await this.cartPage.expectNoProducts();
});

When(
  "I add every search result to the cart",
  async function (this: PlaywrightWorld) {
    this.searchedProductIds = await this.productsPage.searchResultProductIds();
    expect(this.searchedProductIds.length).toBeGreaterThan(0);
    await this.productsPage.addSearchResultsToCart(this.searchedProductIds);
  },
);

Then(
  "all searched products are in the cart",
  async function (this: PlaywrightWorld) {
    await this.cartPage.expectProductsVisible(this.searchedProductIds);
  },
);

When(
  "I sign in with the temporary test account",
  async function (this: PlaywrightWorld) {
    if (!this.registrationDetails) {
      throw new Error("The temporary account was not registered.");
    }
    await this.homePage.openSignupLogin();
    await this.registerUserPage.login(
      this.registrationDetails.email,
      this.registrationDetails.password,
    );
    await this.registerUserPage.expectLoggedInAs(this.registrationDetails.name);
  },
);

When(
  "I scroll to the Recommended Items section",
  async function (this: PlaywrightWorld) {
    await this.homePage.scrollToBottom();
  },
);

Then(
  "the Recommended Items section is displayed",
  async function (this: PlaywrightWorld) {
    await expect(
      this.page.getByRole("heading", { name: /Recommended Items/i }),
    ).toBeVisible();
  },
);

When(
  "I add a recommended item to the cart",
  async function (this: PlaywrightWorld) {
    await this.homePage.addRecommendedProductToCart();
  },
);

Then(
  "the cart contains exactly one product",
  async function (this: PlaywrightWorld) {
    await this.cartPage.expectRowsCount(1);
    await expect(
      this.page.locator("#cart_info tbody tr").first(),
    ).toBeVisible();
  },
);

When(
  "I submit a valid product review",
  async function (this: PlaywrightWorld) {
    await this.productDetailsPage.expectReviewFormVisible();
    await this.productDetailsPage.submitReview({
      name: faker.person.fullName(),
      email: `review-${faker.string.uuid()}@example.com`,
      review: faker.lorem.sentence(),
    });
  },
);

Then(
  "the product review is submitted successfully",
  async function (this: PlaywrightWorld) {
    await this.productDetailsPage.expectReviewSuccess();
  },
);

When(
  "I open signup and login",
  async function (this: PlaywrightWorld) {
    await this.homePage.openSignupLogin();
  },
);

When(
  "I create a new customer account",
  async function (this: PlaywrightWorld) {
    const details = createRegistrationDetails();
    this.registrationDetails = details;
    await this.registerUserPage.expectNewUserSignupVisible();
    await this.registerUserPage.signup(details.name, details.email);
    await this.registerUserPage.fillAccountInformation(details);
    this.accountCleanupRequired = true;
    await this.registerUserPage.createAccount();
    await this.registerUserPage.expectAccountCreated();
    await this.registerUserPage.continueAfterAccountCreated();
    await this.registerUserPage.expectLoggedInAs(details.name);
  },
);

Then(
  "I am logged in as the new customer",
  async function (this: PlaywrightWorld) {
    if (!this.registrationDetails) {
      throw new Error("Customer details were not created in this scenario.");
    }
    await this.registerUserPage.expectLoggedInAs(
      this.registrationDetails.name,
    );
  },
);

When(
  "I log out and log back in with the new customer account",
  async function (this: PlaywrightWorld) {
    if (!this.registrationDetails) {
      throw new Error("Customer details were not created in this scenario.");
    }
    await this.page.getByRole("link", { name: "Logout" }).click();
    await this.homePage.openSignupLogin();
    await expect(
      this.page.getByRole("heading", { name: "Login to your account" }),
    ).toBeVisible();
    await this.registerUserPage.login(
      this.registrationDetails.email,
      this.registrationDetails.password,
    );
    await this.registerUserPage.expectLoggedInAs(
      this.registrationDetails.name,
    );
  },
);

When(
  "I choose registration from the guest checkout prompt",
  async function (this: PlaywrightWorld) {
    await this.cartPage.registerOrLoginFromCheckout();
    await this.registerUserPage.expectNewUserSignupVisible();
  },
);

When(
  "I proceed to checkout",
  async function (this: PlaywrightWorld) {
    await this.cartPage.proceedToCheckout();
  },
);

Then(
  "the guest checkout prompt is displayed",
  async function (this: PlaywrightWorld) {
    await this.cartPage.expectGuestCheckoutModal();
  },
);

When(
  "I complete checkout and pay for the order",
  async function (this: PlaywrightWorld) {
    await this.homePage.openCart();
    await this.cartPage.proceedToCheckout();
    await this.checkoutPage.expectDetailsVisible();
    await this.checkoutPage.placeOrder("Order placed from a Cucumber scenario.");
    await this.checkoutPage.pay(createPaymentDetails());
  },
);

Then(
  "the order confirmation is displayed",
  async function (this: PlaywrightWorld) {
    await this.checkoutPage.expectOrderSuccess();
  },
);

When(
  "I delete the temporary customer account",
  async function (this: PlaywrightWorld) {
    await this.registerUserPage.deleteAccount();
    await this.registerUserPage.expectAccountDeleted();
    this.accountCleanupRequired = false;
  },
);

Then(
  "the account deletion confirmation is displayed",
  async function (this: PlaywrightWorld) {
    await this.registerUserPage.expectAccountDeleted();
  },
);

Then(
  "the checkout addresses match the new customer details",
  async function (this: PlaywrightWorld) {
    if (!this.registrationDetails) {
      throw new Error("Customer details were not created in this scenario.");
    }
    await this.checkoutPage.expectDetailsVisible();
    await this.checkoutPage.expectAddressesMatch(this.registrationDetails);
  },
);

When(
  "I download the invoice and continue",
  async function (this: PlaywrightWorld) {
    await this.checkoutPage.downloadInvoice();
    await this.checkoutPage.continueAfterOrder();
  },
);

When(
  "I scroll to the bottom of the home page",
  async function (this: PlaywrightWorld) {
    await this.homePage.scrollToBottom();
  },
);

Then(
  "the Subscription section is in view",
  async function (this: PlaywrightWorld) {
    await expect(
      this.page.getByRole("heading", { name: /Subscription/i }),
    ).toBeInViewport();
  },
);

When(
  "I scroll to the top using the arrow button",
  async function (this: PlaywrightWorld) {
    await this.homePage.scrollToTopWithArrow();
  },
);

When(
  "I scroll to the top without using the arrow button",
  async function (this: PlaywrightWorld) {
    await this.homePage.scrollToTopWithoutArrow();
  },
);

Then(
  "the home page hero is in view",
  async function (this: PlaywrightWorld) {
    await this.homePage.expectHeroInViewport();
  },
);
