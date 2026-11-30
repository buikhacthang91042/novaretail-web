import {
  GetProductVariantAttributesListType,
  ProductVariantStatus,
} from "./product-variant-type";

export type GetProductType = {
  id: string;
  name: string;
  brand: {
    id: string;
    name: string;
  };
  category: {
    id: string;
    name: string;
  };
};

export type UpdateProductVariantPayload = {
  name?: string;
  sku?: string;
  barcode?: string | null;
  costPrice?: string;
  sellingPrice?: string;
  status?: string;
  attributes?: {
    attributeId: string;
    value: string;
  }[];
};

export type DeleteProductVariantResponse = {
  message: string;
};

export type GetProductVariantDetailType = {
  data: {
    id: string;
    name: string;
    productId: string;
    sku: string;
    barcode: string | null;
    costPrice: string;
    sellingPrice: string;
    status: ProductVariantStatus;
    createdAt: string;
    product: GetProductType;
    productVariantAttributes: GetProductVariantAttributesListType[];
    stocks: unknown[];
  };
};
