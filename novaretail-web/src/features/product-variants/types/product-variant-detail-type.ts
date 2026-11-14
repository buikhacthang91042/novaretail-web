import { GetProductVariantAttributesListType } from "./product-variant-type";

type GetProductType = {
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
  barcode?: string;
  costPrice?: string;
  sellingPrice?: string;
  status?: string;
  attribute?: {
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
    status: string;
    createdAt: string;
    product: GetProductType;
    productVariantAttributes: GetProductVariantAttributesListType[];
    stocks: unknown[];
  };
};
