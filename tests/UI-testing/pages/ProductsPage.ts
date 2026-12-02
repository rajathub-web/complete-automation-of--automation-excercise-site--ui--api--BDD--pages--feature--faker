import { expect, type Locator, type Page } from "@playwright/test";

export class ProductsPage {
  constructor(private readonly page: Page) {}

  private get productCards(): Locator {
    return this.page.locator(".features_items .product-image-wrapper");
  }

  async expectAllProductsVisible(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "All Products" }),
    ).toBeVisible();
    await expect(this.productCards.first()).toBeVisible();
  }

  async viewFirstProduct(): Promise<void> {
    await this.productCards.first().getByRole("link", { name: "View Product" }).click();
  }

  async search(term: string): Promise<void> {
    await this.page.locator("#search_product").fill(term);
    await this.page.locator("#submit_search").click();
  }

  async expectSearchedProductsVisible(): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "Searched Products" }),
    ).toBeVisible();
    await expect(this.productCards.first()).toBeVisible();
  }

  async searchResultProductIds(): Promise<string[]> {
    const count = await this.productCards.count();
    const ids: string[] = [];

    for (let index = 0; index < count; index += 1) {
      const productId = await this.productCards
        .nth(index)
        .locator(".add-to-cart")
        .first()
        .getAttribute("data-product-id");
      if (productId) {
        ids.push(productId);
      }
    }

    return ids;
  }

  async addProductToCart(productId: string): Promise<void> {
    const card = this.productCards.filter({
      has: this.page.locator(`[data-product-id="${productId}"]`),
    }).first();
    await card.hover();
    await card.locator(".add-to-cart").last().click();
    await expect(this.page.locator("#cartModal")).toBeVisible();
  }

  async continueShopping(): Promise<void> {
    await this.page.locator("#cartModal .close-modal").click();
  }

  async viewCartFromModal(): Promise<void> {
    await this.page.locator("#cartModal a[href='/view_cart']").click();
  }

  async addSearchResultsToCart(productIds: string[]): Promise<void> {
    for (let index = 0; index < productIds.length; index += 1) {
      await this.addProductToCart(productIds[index]);
      if (index < productIds.length - 1) {
        await this.continueShopping();
      }
    }
  }

  categoryLink(name: string): Locator {
    if (["Women", "Men", "Kids"].includes(name)) {
      return this.page.locator(`#accordian a[href="#${name}"]`);
    }

    return this.page
      .locator("#accordian .panel-body")
      .getByRole("link", { name, exact: true });
  }

  async expectCategoryVisible(title: string): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
  }

  async expectBrandsVisible(): Promise<void> {
    await expect(this.page.getByRole("heading", { name: "Brands" })).toBeVisible();
  }

  async openBrand(name: string): Promise<void> {
    await this.page.getByRole("link", { name: new RegExp(name, "i") }).click();
  }

  async expectBrandVisible(name: string): Promise<void> {
    await expect(
      this.page.getByRole("heading", {
        name: new RegExp(`Brand - ${name} Products`, "i"),
      }),
    ).toBeVisible();
    await expect(this.productCards.first()).toBeVisible();
  }
}
