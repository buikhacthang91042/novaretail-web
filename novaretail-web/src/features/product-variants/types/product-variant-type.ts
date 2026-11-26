export type GetProductVariantAttributesListType = {
  attribute: {
    id: string;
    name: string;
    code?: string;
  };
  value: string;
};
export type ProductVariantStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED";

export type GetFullProductVariantType = {
  id: string;
  variantId: string;
  attributeId: string;
  value: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type GetProductVariantQuery = {
  page?: number;
  pageSize?: number;
  search?: string;
  productId?: string;
  status?: "" | "ACTIVE" | "INACTIVE" | "ARCHIVED";
};

export type CreateProductVariantPayload = {
  productId: string;
  sku: string;
  name: string;
  barcode?: string | null;
  costPrice: string;
  sellingPrice: string;
  attributes?: {
    attributeId: string;
    value: string;
  }[];
};

export type GetProductVariantListResponse = {
  data: {
    id: string;
    name: string;
    barcode: string | null;
    sku: string;
    status: string;
    costPrice: string;
    sellingPrice: string;
    createdAt: string;
    productVariantAttributes: GetProductVariantAttributesListType[];
  }[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    pageCount: number;
  };
};

export type CreateProductVariantResponse = {
  data: {
    id: string;
    productId: string;
    name: string;
    barcode: string | null;
    sku: string;
    status: string;
    costPrice: string;
    sellingPrice: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
    productVariantAttributes: GetFullProductVariantType[];
  };
};

export type UpdateProductVariantResponse = {
  data: {
    id: string;
    productId: string;
    name: string;
    barcode: string;
    sku: string;
    status: string;
    costPrice: string;
    sellingPrice: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
  };
};
