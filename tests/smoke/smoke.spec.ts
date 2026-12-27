import { test, expect } from "@playwright/test";
import { ApiClient } from "../../api/ApiClient";

test.describe("Smoke tests", { tag: "@smoke" }, () => {
  test("[TC-001] Strona główna ładuje listę produktów", async ({ page }) => {
    // Arrange
    const productNames = page.getByTestId("product-name");

    // Act
    await page.goto("/");

    // Assert
    await expect(productNames.first()).toBeVisible();
    await expect(productNames).toHaveCount(9);
  });

  test("[TC-002] Logowanie poprawnymi danymi", async ({ page, request }) => {
    // Arrange - świeże konto, bo konta na publicznej instancji są kasowane
    const api = new ApiClient(request);
    const unique = Date.now().toString();
    const user = await api.registerUser(unique);
    expect(user.response.status()).toBe(201);

    // Act
    await page.goto("/auth/login");
    await page.getByTestId("email").fill(user.email);
    await page.getByTestId("password").fill(user.password);
    await page.getByTestId("login-submit").click();

    // Assert
    await expect(page).toHaveURL(/\/account/);
    const navMenu = page.getByTestId("nav-menu");
    const cloudflare = page.getByRole("heading", {
      name: "Performing security verification",
    });
    await expect(navMenu.or(cloudflare)).toBeVisible();
    test.skip(
      await cloudflare.isVisible(),
      "Cloudflare blokuje ruch z CI (security verification), test nie jest oceniany",
    );
    await expect(navMenu).toBeVisible();
  });

  test("[TC-003] Wyszukiwarka zwraca wyniki", async ({ page }) => {
    // Arrange
    const productNames = page.getByTestId("product-name");

    // Act
    await page.goto("/");
    await page.getByTestId("search-query").fill("Pliers");
    await page.getByTestId("search-submit").click();

    // Assert
    await expect(productNames.first()).toContainText("Pliers");
  });
});
