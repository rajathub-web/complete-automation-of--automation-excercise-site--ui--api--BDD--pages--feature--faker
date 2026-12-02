import type {
  APIRequestContext,
  APIResponse,
} from "@playwright/test";
import type { RegistrationDetails } from "../../config/helpers/testData.js";

export type ApiPayload = Record<string, unknown>;

function isRecord(value: unknown): value is ApiPayload {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export class AutomationExerciseApi {
  constructor(private readonly request: APIRequestContext) {}

  getProducts(): Promise<ApiPayload> {
    return this.get("/api/productsList");
  }

  postProducts(): Promise<ApiPayload> {
    return this.post("/api/productsList");
  }

  getBrands(): Promise<ApiPayload> {
    return this.get("/api/brandsList");
  }

  putBrands(): Promise<ApiPayload> {
    return this.put("/api/brandsList");
  }

  searchProducts(searchTerm?: string): Promise<ApiPayload> {
    return this.post(
      "/api/searchProduct",
      searchTerm === undefined ? undefined : { search_product: searchTerm },
    );
  }

  verifyLogin(credentials: {
    email?: string;
    password?: string;
  }): Promise<ApiPayload> {
    const form: Record<string, string> = {};
    if (credentials.email !== undefined) {
      form.email = credentials.email;
    }
    if (credentials.password !== undefined) {
      form.password = credentials.password;
    }
    return this.post("/api/verifyLogin", form);
  }

  deleteVerifyLogin(): Promise<ApiPayload> {
    return this.delete("/api/verifyLogin");
  }

  createAccount(details: RegistrationDetails): Promise<ApiPayload> {
    return this.post("/api/createAccount", this.accountForm(details));
  }

  deleteAccount(details: RegistrationDetails): Promise<ApiPayload> {
    return this.delete("/api/deleteAccount", {
      email: details.email,
      password: details.password,
    });
  }

  updateAccount(
    details: RegistrationDetails,
    updates: Partial<Pick<RegistrationDetails, "name" | "company">> = {},
  ): Promise<ApiPayload> {
    return this.put("/api/updateAccount", {
      ...this.accountForm(details),
      ...updates,
    });
  }

  getUserDetailByEmail(email: string): Promise<ApiPayload> {
    return this.get("/api/getUserDetailByEmail", { email });
  }

  private async get(
    path: string,
    params?: Record<string, string>,
  ): Promise<ApiPayload> {
    const response = await this.request.get(path, { params });
    return this.readPayload(response);
  }

  private async post(
    path: string,
    form?: Record<string, string>,
  ): Promise<ApiPayload> {
    const response = await this.request.post(path, form ? { form } : {});
    return this.readPayload(response);
  }

  private async put(
    path: string,
    form?: Record<string, string>,
  ): Promise<ApiPayload> {
    const response = await this.request.put(path, form ? { form } : {});
    return this.readPayload(response);
  }

  private async delete(
    path: string,
    form?: Record<string, string>,
  ): Promise<ApiPayload> {
    const response = await this.request.delete(path, form ? { form } : {});
    return this.readPayload(response);
  }

  private async readPayload(response: APIResponse): Promise<ApiPayload> {
    const payload: unknown = await response.json();
    if (!isRecord(payload) || typeof payload.responseCode !== "number") {
      throw new Error("API response did not contain a numeric responseCode.");
    }
    return payload;
  }

  private accountForm(details: RegistrationDetails): Record<string, string> {
    return {
      name: details.name,
      email: details.email,
      password: details.password,
      title: "Mr",
      birth_date: String(details.birthDate.getDate()),
      birth_month: String(details.birthDate.getMonth() + 1),
      birth_year: String(details.birthDate.getFullYear()),
      firstname: details.firstName,
      lastname: details.lastName,
      company: details.company,
      address1: details.address,
      address2: details.address2,
      country: details.country,
      zipcode: details.zipcode,
      state: details.state,
      city: details.city,
      mobile_number: details.mobileNumber,
    };
  }
}
