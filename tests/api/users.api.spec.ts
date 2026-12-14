import { test, expect } from "@playwright/test";

const apiUrl = process.env.API_URL ?? "https://api.practicesoftwaretesting.com";

test.describe("Authentication API", { tag: "@api" }, () => {
  test(
    "[TC-005] POST logowanie ze złym hasłem",
    { tag: "@regression" },
    async ({ request }) => {
      // Arrange
      const endpoint = `${apiUrl}/users/login`;
      const credentials = {
        email: "nieistniejacy@example.com",
        password: "ZleHaslo123!",
      };

      // Act
      const response = await request.post(endpoint, { data: credentials });
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(401);
      expect(body).toHaveProperty("error");
      expect(body).not.toHaveProperty("access_token");
    },
  );

  test(
    "[TC-006] POST logowanie z pustymi polami zwraca 401",
    { tag: "@regression" },
    async ({ request }) => {
      // Arrange
      const endpoint = `${apiUrl}/users/login`;
      const credentials = {
        email: "",
        password: "",
      };

      // Act
      const response = await request.post(endpoint, { data: credentials });
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(401);
      expect(body.error).toContain("Invalid login request");
      expect(body).not.toHaveProperty("access_token");
    },
  );

  test(
    "[TC-007] POST rejestracja nowego użytkownika zwraca 201",
    { tag: "@regression" },
    async ({ request }) => {
      // Arrange
      const endpoint = `${apiUrl}/users/register`;
      const unique = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
      const newUser = {
        first_name: "Janusz",
        last_name: "Nosacz",
        address: {
          street: "Cebulowa 21",
          house_number: "37",
          city: "Danzig",
          state: "Pomorskie",
          country: "Poland",
          postal_code: "80-001",
        },
        phone: "511512513",
        dob: "1970-01-01",
        password: `Tst!${unique}#Zq`,
        email: `j.nosacz.${unique}@example.com`,
      };

      // Act
      const response = await request.post(endpoint, { data: newUser });
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(201);
      expect(body).toHaveProperty("email", newUser.email);
      expect(body).not.toHaveProperty("password");
    },
  );

  test(
    "[TC-009] GET /users/me bez tokenu zwraca 401",
    { tag: "@regression" },
    async ({ request }) => {
      // Arrange
      const endpoint = `${apiUrl}/users/me`;

      // Act
      const response = await request.get(endpoint);
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(401);
      expect(body).toHaveProperty("message");
    },
  );
});
