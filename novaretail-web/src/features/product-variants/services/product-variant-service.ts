import { apiClient } from "@/src/shared/lib/api-client";
import {
  CreateProductVariantPayload,
  CreateProductVariantResponse,
  GetProductVariantListResponse,
  GetProductVariantQuery,
} from "../types/product-variant-type";

export async function getProductVariantList(
  query: GetProductVariantQuery,
  signal?: AbortSignal,
): Promise<GetProductVariantListResponse> {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });
  const response = await apiClient(
    `/api/v1/product-variants?${params.toString()}`,
    {
      method: "GET",
      signal,
    },
  );
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message =
      errorData?.message ??
      `Get List Product Variant Fail (${response.status})`;
    throw new Error(Array.isArray(message) ? message.join(", ") : message);
  }
  const json = await response.json();
  return json;
}

export async function createProductVariant(
  body: CreateProductVariantPayload,
  signal?: AbortSignal,
): Promise<CreateProductVariantResponse> {
  const response = await apiClient("/api/v1/product-variants", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal,
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message =
      errorData?.message ??
      `Create New Product Variant Failed (${response.status})`;
    throw new Error(Array.isArray(message) ? message.join(", ") : message);
  }

  const json = await response.json();
  return json;
}
