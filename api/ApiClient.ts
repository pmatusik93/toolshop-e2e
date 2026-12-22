import { APIRequestContext } from "@playwright/test";

const apiUrl = process.env.API_URL ?? "https://api.practicesoftwaretesting.com";

export class ApiClient {
  constructor(private request: APIRequestContext) {}

  async registerUser(uniqueId: string) {
    const email = `user.${uniqueId}@example.com`;
    const password = `Tst!${uniqueId}#Zq`;

    const response = await this.request.post(`${apiUrl}/users/register`, {
      data: {
        first_name: "Test",
        last_name: "User",
        address: {
          street: "Testowa",
          house_number: "1",
          city: "Test",
          state: "Test",
          country: "Poland",
          postal_code: "00-000",
        },
        phone: "123456789",
        dob: "1990-01-01",
        email: email,
        password: password,
      },
    });

    return { response, email, password };
  }

  async login(email: string, password: string) {
    return await this.request.post(`${apiUrl}/users/login`, {
      data: { email, password },
    });
  }
}
