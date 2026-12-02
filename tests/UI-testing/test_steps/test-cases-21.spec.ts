import { test } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { HomePage } from "../pages/HomePage.js";
import { ProductDetailsPage } from "../pages/ProductDetailsPage.js";
import { ProductsPage } from "../pages/ProductsPage.js";

test("Test Case 21: Add review on product", async ({ page }) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);
  const productDetailsPage = new ProductDetailsPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openProducts();
  await productsPage.expectAllProductsVisible();
  await productsPage.viewFirstProduct();
  await productDetailsPage.expectReviewFormVisible();
  await productDetailsPage.submitReview({
    name: faker.person.fullName(),
    email: `review-${faker.string.uuid()}@example.com`,
    review: faker.lorem.sentence(),
  });
  await productDetailsPage.expectReviewSuccess();
});
