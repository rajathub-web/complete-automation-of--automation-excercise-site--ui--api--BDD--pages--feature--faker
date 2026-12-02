import { expect } from "@playwright/test";
import { test } from "../../config/fixtures/fixtures.js";
import { CartPage } from "../pages/CartPage.js";
import { HomePage } from "../pages/HomePage.js";
import { ProductDetailsPage } from "../pages/ProductDetailsPage.js";
import { ProductsPage } from "../pages/ProductsPage.js";
import { RegisterUserPage } from "../pages/RegisterUserPage.js";

test("Test Case 12: Add Products in Cart", async ({ page }) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openProducts();
  await productsPage.expectAllProductsVisible();
  await productsPage.addProductToCart("1");
  await productsPage.continueShopping();
  await productsPage.addProductToCart("2");
  await productsPage.viewCartFromModal();

  await cartPage.expectVisible();
  await cartPage.expectProductsVisible(["1", "2"]);
  await cartPage.expectPriceAndTotal("1", "Rs. 500");
  await cartPage.expectPriceAndTotal("2", "Rs. 400");
  await cartPage.expectQuantity("1", 1);
  await cartPage.expectQuantity("2", 1);
});

test("Test Case 13: Verify Product quantity in Cart", async ({ page }) => {
  const homePage = new HomePage(page);
  const productDetailsPage = new ProductDetailsPage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await page
    .locator(".features_items .product-image-wrapper")
    .first()
    .getByRole("link", { name: "View Product" })
    .click();
  await productDetailsPage.expectDetailsVisible();
  await productDetailsPage.setQuantity(4);
  await productDetailsPage.addToCart();
  await page.locator("#cartModal a[href='/view_cart']").click();

  await cartPage.expectVisible();
  await cartPage.expectProductsVisible(["1"]);
  await cartPage.expectQuantity("1", 4);
});

test("Test Case 17: Remove Products From Cart", async ({ page }) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openProducts();
  await productsPage.addProductToCart("1");
  await productsPage.viewCartFromModal();
  await cartPage.expectVisible();
  await cartPage.expectProductsVisible(["1"]);
  await cartPage.removeProduct("1");
  await cartPage.expectNoProducts();
});

test("Test Case 20: Search Products and Verify Cart After Login", async ({
  page,
  registeredAccount,
}) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const registerUserPage = new RegisterUserPage(page);

  await homePage.goto();
  await homePage.openProducts();
  await productsPage.expectAllProductsVisible();
  await productsPage.search("Blue Top");
  await productsPage.expectSearchedProductsVisible();
  const productIds = await productsPage.searchResultProductIds();
  expect(productIds.length).toBeGreaterThan(0);
  await productsPage.addSearchResultsToCart(productIds);
  await productsPage.viewCartFromModal();
  await cartPage.expectProductsVisible(productIds);

  await homePage.openSignupLogin();
  await registerUserPage.login(
    registeredAccount.email,
    registeredAccount.password,
  );
  await registerUserPage.expectLoggedInAs(registeredAccount.name);
  await homePage.openCart();
  await cartPage.expectProductsVisible(productIds);
});

test("Test Case 22: Add to cart from Recommended items", async ({ page }) => {
  const homePage = new HomePage(page);
  const cartPage = new CartPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.scrollToBottom();
  await expect(
    page.getByRole("heading", { name: /Recommended Items/i }),
  ).toBeVisible();
  await homePage.addRecommendedProductToCart();
  await page.locator("#cartModal a[href='/view_cart']").click();

  await cartPage.expectVisible();
  await cartPage.expectRowsCount(1);
  await expect(page.locator("#cart_info tbody tr").first()).toBeVisible();
});
