import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/HomePage.js";
import { ProductsPage } from "../pages/ProductsPage.js";

test("Test Case 18: View Category Products", async ({ page }) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await expect(page.getByRole("heading", { name: "Category" })).toBeVisible();
  await productsPage.categoryLink("Women").click();
  await productsPage.categoryLink("Tops").click();
  await productsPage.expectCategoryVisible("Women - Tops Products");

  await productsPage.categoryLink("Men").click();
  await productsPage.categoryLink("Jeans").click();
  await productsPage.expectCategoryVisible("Men - Jeans Products");
});

test("Test Case 19: View & Cart Brand Products", async ({ page }) => {
  const homePage = new HomePage(page);
  const productsPage = new ProductsPage(page);

  await homePage.goto();
  await homePage.expectVisible();
  await homePage.openProducts();
  await productsPage.expectBrandsVisible();
  await productsPage.openBrand("Polo");
  await productsPage.expectBrandVisible("Polo");
  await productsPage.openBrand("Madame");
  await productsPage.expectBrandVisible("Madame");
});
