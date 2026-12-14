import { test, expect } from "@playwright/test";

const apiUrl = process.env.API_URL ?? "https://api.practicesoftwaretesting.com";

test.describe("API smoke tests", { tag: "@api" }, () => {
  test("[TC-004] GET /products zwraca listę produktów", async ({ request }) => {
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
  });
});
