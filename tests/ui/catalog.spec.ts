import { test, expect } from "@playwright/test";

test.describe("Catalog UI", { tag: "@ui" }, () => {
  test(
    "[TC-014] wyszukiwanie nieistniejącego produktu",
    { tag: "@regression" },
    async ({ page }) => {
      // Arrange
      const query = "nieistniejacy-produkt";

      // Act
      await page.goto("/");
      await page.getByTestId("search-query").fill(query);
      await page.getByTestId("search-submit").click();

      // Assert
      await expect(page.getByTestId("no-results")).toContainText("no products");
    },
  );

  test(
    "[TC-015] filtrowanie produktów po kategorii",
    { tag: "@smoke" },
    async ({ page }) => {
      // Arrange
      const hammerCategory = page.getByRole("checkbox", {
        name: "Hammer",
        exact: true,
      });
      const productNames = page.getByTestId("product-name");

      // Act
      await page.goto("/");
      await hammerCategory.check();

      // Assert
      await expect(hammerCategory).toBeChecked();
      await expect(productNames.first()).toContainText(/Hammer/i);

      const names = await productNames.allTextContents();
      expect(names.length).toBeGreaterThan(0);
      for (const name of names) {
        expect(name).toMatch(/Hammer/i);
      }
    },
  );

  test(
    "[TC-016] otwarcie szczegółów produktu",
    { tag: "@smoke" },
    async ({ page }) => {
      // Arrange
      const firstProduct = page.getByTestId("product-name").first();

      // Act
      await page.goto("/");
      const productName = await firstProduct.innerText();
      await firstProduct.click();

      // Assert
      await expect(page).toHaveURL(/\/product\//);
      await expect(page.getByTestId("product-name")).toHaveText(productName);
      await expect(page.getByTestId("unit-price")).toHaveText(/\d+\.\d{2}/);
      await expect(page.getByTestId("product-description")).not.toBeEmpty();
    },
  );

  test(
    "[TC-017] dodanie produktu do koszyka",
    { tag: "@smoke" },
    async ({ page }) => {
      // Arrange
      const firstProduct = page.getByTestId("product-name").first();

      // Act
      await page.goto("/");
      const productName = await firstProduct.innerText();
      await firstProduct.click();
      await page.getByTestId("add-to-cart").click();
      await expect(page.getByTestId("cart-quantity")).toContainText("1");
      await page.getByTestId("nav-cart").click();

      // Assert
      await expect(page).toHaveURL(/\/checkout/);
      await expect(page.getByTestId("product-title")).toHaveText(productName);
      await expect(page.getByTestId("product-quantity")).toHaveValue("1");
    },
  );

  test(
    "[TC-018] zmiana ilości produktu w koszuku",
    { tag: "@smoke" },
    async ({ page }) => {
      // Arrange
      const firstProduct = page.getByTestId("product-name").first();

      // Act
      await page.goto("/");
      const productName = await firstProduct.innerText();
      await firstProduct.click();
      await page.getByTestId("add-to-cart").click();
      await expect(page.getByTestId("cart-quantity")).toContainText("1");
      await page.getByTestId("nav-cart").click();

      // Assert
      await expect(page).toHaveURL(/\/checkout/);
      await expect(page.getByTestId("product-title")).toHaveText(productName);
      await expect(page.getByTestId("product-quantity")).toHaveValue("1");
      await page.getByTestId("product-quantity").fill("2");
      await expect(page.getByTestId("product-quantity")).toHaveValue("2");
      await page.keyboard.press("Tab");
    },
  );

  test.only(
    "[TC-019] usunięcie produktu z koszyka",
    { tag: "@smoke" },
    async ({ page }) => {
      // Arrange
      const firstProduct = page.getByTestId("product-name").first();

      // Act
      await page.goto("/");
      const productName = await firstProduct.innerText();
      await firstProduct.click();
      await page.getByTestId("add-to-cart").click();
      await expect(page.getByTestId("cart-quantity")).toContainText("1");
      await page.getByTestId("nav-cart").click();

      // Assert
      await expect(page).toHaveURL(/\/checkout/);
      await expect(page.getByTestId("product-title")).toHaveText(productName);
      await expect(page.getByTestId("product-quantity")).toHaveValue("1");
      await page.locator(".btn.btn-danger").click();
      await expect(
        page.getByText("The cart is empty. Nothing to display."),
      ).toBeVisible();
    },
  );
});
