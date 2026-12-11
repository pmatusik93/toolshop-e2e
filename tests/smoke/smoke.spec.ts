import { test, expect } from "@playwright/test";

test.describe("Smoke tests", () => {
  test("[TC-001] Strona główna ładuje listę produktów", async ({ page }) => {
    // Arrange
    const productNames = page.getByTestId("product-name");

    // Act
    await page.goto("/");

    // Assert
    await expect(productNames.first()).toBeVisible();
    await expect(productNames).toHaveCount(9);
  });

  test("[TC-002] Logowanie poprawnymi danymi", async ({ page }) => {
    // Arrange
    const email = process.env.USER_EMAIL;
    const password = process.env.USER_PASSWORD;

    // Act
    await page.goto("/auth/login");
    await page.getByTestId("email").fill(email);
    await page.getByTestId("password").fill(password);
    await page.getByTestId("login-submit").click();

    // Assert
    await expect(page).toHaveURL(/\/account/);
    await expect(page.getByTestId("nav-menu")).toBeVisible();
  });

  test.only("[TC-003] Wyszukiwarka zwraca wyniki", async ({ page }) => {
    //Arrange
    const productNames = page.getByTestId("product-name");
    // Act
    await page.goto("/");
    await page.locator('[data-test="search-query"]').fill("Pliers");
    await page.locator('[data-test="search-submit"]').click();
    // Assert
    await expect(productNames.first()).toContainText("Pliers");
  });
});
