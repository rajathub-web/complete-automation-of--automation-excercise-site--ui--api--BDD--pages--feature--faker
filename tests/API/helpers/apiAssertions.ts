import { expect } from "@playwright/test";
import type { ApiPayload } from "../pages/AutomationExerciseApi.js";
import type { RegistrationDetails } from "../../config/helpers/testData.js";

type ApiRecord = Record<string, unknown>;

function isRecord(value: unknown): value is ApiRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function expectRecord(value: unknown, description: string): ApiRecord {
  if (!isRecord(value)) {
    throw new Error(`Expected ${description} to be an object.`);
  }
  return value;
}

export function expectProductList(payload: ApiPayload): void {
  const products = payload.products;
  if (!Array.isArray(products) || products.length === 0) {
    throw new Error("Expected products to be a non-empty array.");
  }

  products.forEach((value, index) => {
    const product = expectRecord(value, `products[${index}]`);
    expect(product.id, `products[${index}].id`).toEqual(expect.any(Number));
    expect(product.name, `products[${index}].name`).toEqual(
      expect.any(String),
    );
    expect(product.price, `products[${index}].price`).toEqual(
      expect.any(String),
    );
    expect(product.brand, `products[${index}].brand`).toEqual(
      expect.any(String),
    );
  });
}

export function expectBrandList(payload: ApiPayload): void {
  const brands = payload.brands;
  if (!Array.isArray(brands) || brands.length === 0) {
    throw new Error("Expected brands to be a non-empty array.");
  }

  brands.forEach((value, index) => {
    const brand = expectRecord(value, `brands[${index}]`);
    expect(brand.id, `brands[${index}].id`).toEqual(expect.any(Number));
    expect(brand.brand, `brands[${index}].brand`).toEqual(
      expect.any(String),
    );
  });
}

export function expectAccountDetails(
  payload: ApiPayload,
  expected: Pick<RegistrationDetails, "email" | "name" | "company">,
): void {
  const user = expectRecord(payload.user, "user");
  expect(user.email).toBe(expected.email);
  expect(user.name).toBe(expected.name);
  expect(user.company).toBe(expected.company);
}
