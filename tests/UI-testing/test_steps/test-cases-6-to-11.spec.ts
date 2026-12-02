import { resolve } from "node:path";
import { expect, test } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { CartPage } from "../pages/CartPage.js";
import { ContactUsPage } from "../pages/ContactUsPage.js";
import { HomePage } from "../pages/HomePage.js";
import { ProductDetailsPage } from "../pages/ProductDetailsPage.js";
import { ProductsPage } from "../pages/ProductsPage.js";

test("Test Case 6: Contact Us Form", async ({ page }) => {
  const homePage = new HomePage(page);
  const contactUsPage = new ContactUsPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openContactUs();
  await page.reload();
  await contactUsPage.expectVisible();
  await contactUsPage.fillForm({
    name: faker.person.fullName(),
    email: `contact-${faker.string.uuid()}@example.com`,
    subject: faker.lorem.sentence(),
    message: faker.lorem.paragraph(),
    filePath: resolve("tests", "config", "fixtures", "contact-upload.txt"),
  });
  const dialogHandled = page
    .waitForEvent("dialog")
    .then((dialog) => dialog.accept());
  await contactUsPage.submit();
  await dialogHandled;
  await contactUsPage.expectSuccess();
  await contactUsPage.returnHome();
  await homePage.expectVisible();
});

test("Test Case 7: Verify Test Cases Page", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openTestCases();

  await expect(page).toHaveURL(/\/test_cases\/?$/);
  await expect(
    page.getByRole("heading", { name: "Test Cases", exact: true }),
  ).toBeVisible();
});

test("Test Case 8: Verify All Products and product detail page", async ({
  page,
}) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const productDetailsPage = new ProductDetailsPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openProducts();
  await productsPage.expectAllProductsVisible();
  await productsPage.viewFirstProduct();
  await productDetailsPage.expectDetailsVisible();
});

test("Test Case 9: Search Product", async ({ page }) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openProducts();
  await productsPage.expectAllProductsVisible();
  await productsPage.search("Blue Top");
  await productsPage.expectSearchedProductsVisible();
});

test("Test Case 10: Verify Subscription in home page", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openSubscription();
  await homePage.subscribe(`subscribe-${faker.string.uuid()}@example.com`);
});

test("Test Case 11: Verify Subscription in Cart page", async ({ page }) => {
  const homePage = new HomePage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openCart();
  await cartPage.expectVisible();
  await cartPage.expectSubscriptionVisible();
  await cartPage.subscribe(`cart-${faker.string.uuid()}@example.com`);
});
