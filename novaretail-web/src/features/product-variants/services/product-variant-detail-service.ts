import { apiClient } from "@/src/shared/lib/api-client";
import {
  DeleteProductVariantResponse,
  GetProductVariantDetailType,
  UpdateProductVariantPayload,
} from "../types/product-variant-detail-type";
import { UpdateProductVariantResponse } from "../types/product-variant-type";

export async function getProductVariantDetail(
  id: string,
  signal?: AbortSignal,
): Promise<GetProductVariantDetailType> {
  const response = await apiClient(`/api/v1/product-variants/${id}`, {
    method: "GET",
    signal,
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message =
      errorData?.message ??
      `Get Product Variant Detail Failed (${response.status})`;

    throw new Error(Array.isArray(message) ? message.join(", ") : message);
  }
  const json = await response.json();
  return json;
}

export async function updateProductVariant(
  id: string,
  body: UpdateProductVariantPayload,
  signal?: AbortSignal,
): Promise<UpdateProductVariantResponse> {
  const response = await apiClient(`/api/v1/product-variants/${id}`, {
    method: "PATCH",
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
      `Update Product Variant Failed (${response.status})`;
    throw new Error(Array.isArray(message) ? message.join(", ") : message);
  }
  const json = await response.json();
  return json;
}

export async function deleteProductVariant(
  id: string,
  signal?: AbortSignal,
): Promise<DeleteProductVariantResponse> {
  const response = await apiClient(`/api/v1/product-variants/${id}`, {
    method: "DELETE",
    signal,
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message =
      errorData?.message ??
      `Delete Product Variant Failed (${response.status})`;
    throw new Error(Array.isArray(message) ? message.join(", ") : message);
  }
  const json = await response.json();
  return json;
}
