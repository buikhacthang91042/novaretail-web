import { apiClient } from "@/src/shared/lib/api-client";
import { GetProdcutAttributePayload } from "../types/product-attributes-type";

export async function getProductAttribute(
  query: GetProdcutAttributePayload,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });
  const response = await apiClient(
    `/api/v1/product-attributes?${params.toString()}`,
    {
      method: "GET",
      signal,
    },
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const errorMessage =
      errorData?.message ??
      `Get List Product Attribute Error (${response.status})`;
    throw new Error(errorMessage);
  }
  const json = await response.json();
  return json;
}
