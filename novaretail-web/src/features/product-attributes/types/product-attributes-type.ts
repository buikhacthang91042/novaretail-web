export type ProductAttributeItem = {
  id: string;
  name: string;
};

export type GetProdcutAttributePayload = {
  search?: string;
  page?: number;
  pageSize?: number;
};

export type GetProductAttributeResponse = {
  data: ProductAttributeItem[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    pageCount: number;
  };
};
