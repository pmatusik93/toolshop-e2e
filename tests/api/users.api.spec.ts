import { test, expect } from "@playwright/test";
import { ApiClient } from "../../api/ApiClient";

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
      const api = new ApiClient(request);
      const unique = Date.now().toString();

      // Act
      const user = await api.registerUser(unique);
      const response = user.response;
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(201);
      expect(body).toHaveProperty("email", user.email);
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

  test(
    "[TC-010] POST /users/login zwraca token",
    { tag: "@regression" },
    async ({ request }) => {
      // Arrange
      const api = new ApiClient(request);
      const unique = Date.now().toString();

      const user = await api.registerUser(unique);

      // Act
      const response = await api.login(user.email, user.password);
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(200);
      expect(body.access_token).toEqual(expect.any(String));
      expect(body.access_token.length).toBeGreaterThan(0);
    },
  );

  test(
    "[TC-013] GET /users/me z poprawnym tokenem zwraca profil",
    { tag: "@regression" },
    async ({ request }) => {
      // Arrange
      const api = new ApiClient(request);
      const unique = Date.now().toString();
      const user = await api.registerUser(unique);
      const loginResponse = await api.login(user.email, user.password);
      const loginBody = await loginResponse.json();
      const token = loginBody.access_token;

      // Act
      const response = await request.get(`${apiUrl}/users/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const body = await response.json();

      // Assert
      expect(response.status()).toBe(200);
      expect(body).toHaveProperty("email", user.email);
    },
  );
});
