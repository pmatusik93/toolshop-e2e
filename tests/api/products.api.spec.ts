import { test, expect } from "@playwright/test";

const apiUrl = process.env.API_URL ?? "https://api.practicesoftwaretesting.com";

test.describe("Products API", { tag: "@api" }, () => {
  test(
    "[TC-004] GET /products zwraca listę produktów",
    { tag: "@smoke" },
    async ({ request }) => {
      // Arrange
      const endpoint = `${apiUrl}/products`;

      // Act
      const response = await request.get(endpoint);
      const body = await response.json();

      // Assert // sprawdzić czy zwraca 200, min jedno pole/przykładowe kilku pól z json body [swgr:https://api-v1.practicesoftwaretesting.com/api/documentation#/Product/getProducts]
      expect(response.status()).toBe(200);
      expect(body.data.length).toBeGreaterThan(0);
      expect(body.data[0]).toHaveProperty("id");
      expect(body.data[0]).toHaveProperty("name");
      expect(body.data[0]).toHaveProperty("price");
    },
  );

  test(
    "[TC-008] GET /products/nonexistent zwraca 404",
    { tag: "@regression" },
    async ({ request }) => {
      // Arrange
      const endpoint = `${apiUrl}/products/nonexistent`;

      // Act
      const response = await request.get(endpoint);
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(404);
      expect(body).toHaveProperty("message");
    },
  );

  test(
    "[TC-011] GET /categories zwraca listę kategorii",
    { tag: ["@regression", "@smoke"] },
    async ({ request }) => {
      // Arrange
      const endpoint = `${apiUrl}/categories`;

      // Act
      const response = await request.get(endpoint);
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(200);
      expect(Array.isArray(body)).toBeTruthy();
      expect(body.length).toBeGreaterThan(0);
      expect(body[0]).toHaveProperty("id");
      expect(body[0]).toHaveProperty("name");
    },
  );

  test(
    "[TC-012] GET /brands zwraca listę marek",
    { tag: ["@regression", "@smoke"] },
    async ({ request }) => {
      // Arrange
      const endpoint = `${apiUrl}/brands`;

      // Act
      const response = await request.get(endpoint);
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(200);
      expect(Array.isArray(body)).toBeTruthy();
      expect(body.length).toBeGreaterThan(0);
      expect(body[0]).toHaveProperty("id");
      expect(body[0]).toHaveProperty("name");
    },
  );

});
