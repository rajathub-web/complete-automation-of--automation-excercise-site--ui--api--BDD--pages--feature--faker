import { expect, test } from "@playwright/test";

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1280, height: 800 },
];

for (const viewport of viewports) {
  test(`product navigation is keyboard-accessible at ${viewport.name} size`, async ({
    page,
  }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "AutomationExercise" }).first(),
    ).toBeVisible();

    const navigationToggle = page.locator(".navbar-toggle");
    if (viewport.width < 768 && (await navigationToggle.isVisible())) {
      await navigationToggle.click();
    }

    const productsLink = page.getByRole("link", {
      name: "Products",
      exact: true,
    });
    await expect(productsLink).toBeVisible();
    await expect(productsLink).toBeInViewport();
    await productsLink.focus();
    await expect(productsLink).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/products\/?$/);
    await expect(
      page.getByRole("heading", { name: "All Products" }),
    ).toBeVisible();
  });
}
