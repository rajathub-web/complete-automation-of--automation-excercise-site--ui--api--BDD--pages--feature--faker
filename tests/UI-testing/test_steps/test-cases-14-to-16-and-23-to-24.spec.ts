import { expect, test } from "@playwright/test";
import {
  createPaymentDetails,
  createRegistrationDetails,
} from "../../config/helpers/testData.js";
import { CartPage } from "../pages/CartPage.js";
import { CheckoutPage } from "../pages/CheckoutPage.js";
import { HomePage } from "../pages/HomePage.js";
import { ProductsPage } from "../pages/ProductsPage.js";
import { RegisterUserPage } from "../pages/RegisterUserPage.js";

test.setTimeout(120_000);

test("Test Case 14: Place Order - Register while Checkout", async ({
  page,
}) => {
  const account = createRegistrationDetails();
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const registerUserPage = new RegisterUserPage(page);
  let accountCreationSubmitted = false;
  let accountDeleted = false;

  try {
    await homePage.goto();
    await homePage.expectVisible();
    await homePage.openProducts();
    await productsPage.addProductToCart("1");
    await productsPage.viewCartFromModal();
    await cartPage.expectVisible();
    await cartPage.proceedToCheckout();
    await cartPage.expectGuestCheckoutModal();
    await cartPage.registerOrLoginFromCheckout();

    await registerUserPage.expectNewUserSignupVisible();
    await registerUserPage.signup(account.name, account.email);
    await registerUserPage.fillAccountInformation(account);
    accountCreationSubmitted = true;
    await registerUserPage.createAccount();
    await registerUserPage.expectAccountCreated();
    await registerUserPage.continueAfterAccountCreated();
    await registerUserPage.expectLoggedInAs(account.name);

    await homePage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.expectDetailsVisible();
    await checkoutPage.placeOrder("Order placed from Test Case 14.");
    await checkoutPage.pay(createPaymentDetails());
    await checkoutPage.expectOrderSuccess();
    await registerUserPage.deleteAccount();
    await registerUserPage.expectAccountDeleted();
    accountDeleted = true;
    await registerUserPage.continueAfterAccountDeleted();
  } finally {
    if (accountCreationSubmitted && !accountDeleted) {
      await registerUserPage.ensureAccountDeleted(
        account.email,
        account.password,
      );
    }
  }
});

test("Test Case 15: Place Order - Register before Checkout", async ({
  page,
}) => {
  const account = createRegistrationDetails();
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const registerUserPage = new RegisterUserPage(page);
  let accountCreationSubmitted = false;
  let accountDeleted = false;

  try {
    await homePage.goto();
    await homePage.expectVisible();
    await homePage.openSignupLogin();
    await registerUserPage.expectNewUserSignupVisible();
    await registerUserPage.signup(account.name, account.email);
    await registerUserPage.fillAccountInformation(account);
    accountCreationSubmitted = true;
    await registerUserPage.createAccount();
    await registerUserPage.expectAccountCreated();
    await registerUserPage.continueAfterAccountCreated();
    await registerUserPage.expectLoggedInAs(account.name);

    await homePage.openProducts();
    await productsPage.addProductToCart("1");
    await productsPage.viewCartFromModal();
    await cartPage.expectVisible();
    await cartPage.proceedToCheckout();
    await checkoutPage.expectDetailsVisible();
    await checkoutPage.placeOrder("Order placed from Test Case 15.");
    await checkoutPage.pay(createPaymentDetails());
    await checkoutPage.expectOrderSuccess();
    await registerUserPage.deleteAccount();
    await registerUserPage.expectAccountDeleted();
    accountDeleted = true;
    await registerUserPage.continueAfterAccountDeleted();
  } finally {
    if (accountCreationSubmitted && !accountDeleted) {
      await registerUserPage.ensureAccountDeleted(
        account.email,
        account.password,
      );
    }
  }
});

test("Test Case 16: Place Order - Login before Checkout", async ({ page }) => {
  const account = createRegistrationDetails();
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const registerUserPage = new RegisterUserPage(page);
  let accountCreationSubmitted = false;
  let accountDeleted = false;

  try {
    await homePage.goto();
    await homePage.expectVisible();
    await homePage.openSignupLogin();
    await registerUserPage.expectNewUserSignupVisible();
    await registerUserPage.signup(account.name, account.email);
    await registerUserPage.fillAccountInformation(account);
    accountCreationSubmitted = true;
    await registerUserPage.createAccount();
    await registerUserPage.expectAccountCreated();
    await registerUserPage.continueAfterAccountCreated();
    await registerUserPage.expectLoggedInAs(account.name);

    await page.getByRole("link", { name: "Logout" }).click();
    await homePage.openSignupLogin();
    await expect(
      page.getByRole("heading", { name: "Login to your account" }),
    ).toBeVisible();
    await registerUserPage.login(account.email, account.password);
    await registerUserPage.expectLoggedInAs(account.name);

    await homePage.openProducts();
    await productsPage.addProductToCart("1");
    await productsPage.viewCartFromModal();
    await cartPage.expectVisible();
    await cartPage.proceedToCheckout();
    await checkoutPage.expectDetailsVisible();
    await checkoutPage.placeOrder("Order placed from Test Case 16.");
    await checkoutPage.pay(createPaymentDetails());
    await checkoutPage.expectOrderSuccess();
    await registerUserPage.deleteAccount();
    await registerUserPage.expectAccountDeleted();
    accountDeleted = true;
    await registerUserPage.continueAfterAccountDeleted();
  } finally {
    if (accountCreationSubmitted && !accountDeleted) {
      await registerUserPage.ensureAccountDeleted(
        account.email,
        account.password,
      );
    }
  }
});

test("Test Case 23: Verify address details in checkout page", async ({
  page,
}) => {
  const account = createRegistrationDetails();
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const registerUserPage = new RegisterUserPage(page);
  let accountCreationSubmitted = false;
  let accountDeleted = false;

  try {
    await homePage.goto();
    await homePage.expectVisible();
    await homePage.openSignupLogin();
    await registerUserPage.expectNewUserSignupVisible();
    await registerUserPage.signup(account.name, account.email);
    await registerUserPage.fillAccountInformation(account);
    accountCreationSubmitted = true;
    await registerUserPage.createAccount();
    await registerUserPage.expectAccountCreated();
    await registerUserPage.continueAfterAccountCreated();
    await registerUserPage.expectLoggedInAs(account.name);

    await homePage.openProducts();
    await productsPage.addProductToCart("1");
    await productsPage.viewCartFromModal();
    await cartPage.expectVisible();
    await cartPage.proceedToCheckout();
    await checkoutPage.expectDetailsVisible();
    await checkoutPage.expectAddressesMatch(account);
    await registerUserPage.deleteAccount();
    await registerUserPage.expectAccountDeleted();
    accountDeleted = true;
    await registerUserPage.continueAfterAccountDeleted();
  } finally {
    if (accountCreationSubmitted && !accountDeleted) {
      await registerUserPage.ensureAccountDeleted(
        account.email,
        account.password,
      );
    }
  }
});

test("Test Case 24: Download Invoice after purchase order", async ({
  page,
}) => {
  const account = createRegistrationDetails();
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const registerUserPage = new RegisterUserPage(page);
  let accountCreationSubmitted = false;
  let accountDeleted = false;

  try {
    await homePage.goto();
    await homePage.expectVisible();
    await homePage.openProducts();
    await productsPage.addProductToCart("1");
    await productsPage.viewCartFromModal();
    await cartPage.expectVisible();
    await cartPage.proceedToCheckout();
    await cartPage.expectGuestCheckoutModal();
    await cartPage.registerOrLoginFromCheckout();

    await registerUserPage.expectNewUserSignupVisible();
    await registerUserPage.signup(account.name, account.email);
    await registerUserPage.fillAccountInformation(account);
    accountCreationSubmitted = true;
    await registerUserPage.createAccount();
    await registerUserPage.expectAccountCreated();
    await registerUserPage.continueAfterAccountCreated();
    await registerUserPage.expectLoggedInAs(account.name);

    await homePage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.expectDetailsVisible();
    await checkoutPage.placeOrder("Order placed from Test Case 24.");
    await checkoutPage.pay(createPaymentDetails());
    await checkoutPage.expectOrderSuccess();
    await checkoutPage.downloadInvoice();
    await checkoutPage.continueAfterOrder();
    await registerUserPage.deleteAccount();
    await registerUserPage.expectAccountDeleted();
    accountDeleted = true;
    await registerUserPage.continueAfterAccountDeleted();
  } finally {
    if (accountCreationSubmitted && !accountDeleted) {
      await registerUserPage.ensureAccountDeleted(
        account.email,
        account.password,
      );
    }
  }
});
