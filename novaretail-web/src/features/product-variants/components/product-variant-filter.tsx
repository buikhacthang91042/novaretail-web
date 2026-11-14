import {
  ProductVariantStatus,
  ProductVariantStatusType,
} from "@/src/shared/constants/status";
import { GetProductResponse } from "../../products/types/product.types";
import { GetProductVariantQuery } from "../types/product-variant-type";

type Props = {
  productList: GetProductResponse;
  onFilterChange: (patch: Partial<Props["filters"]>) => void;
  filters: GetProductVariantQuery;
  productsLoading: boolean;
  productError: string;
};

function ProductVariantFilter({
  filters,
  onFilterChange,
  productError,
  productList,
  productsLoading,
}: Props) {
  const handleFilterChange = <K extends keyof Props["filters"]>(
    key: K,
    value: Props["filters"][K],
  ) => {
    onFilterChange({
      [key]: value,
    });
  };
  return (
    <div>
      <div className="border border-gray-500 rounded-xl p-5 grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-gray-500 text-sm">Search</label>
          <input
            type="text"
            placeholder="Search by name, sku and barcode"
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="border border-gray-400 rounded-md h-11 px-2"
          />
        </div>
        <div className="flex w-full gap-2">
          <div className="flex flex-1 min-w-0 flex-col gap-1">
            <label className="text-gray-500 text-sm">Status</label>
            <select
              value={filters.status}
              onChange={(e) =>
                handleFilterChange(
                  "status",
                  e.target.value as ProductVariantStatusType,
                )
              }
              className="border border-gray-400 rounded-md h-11 text-gray-500 "
            >
              {ProductVariantStatus.map((status) => (
                <option key={status.label} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex  flex-1 min-w-0 flex-col gap-1">
            <label className="text-gray-500 text-sm">Product</label>
            <select
              value={filters.productId}
              onChange={(e) => handleFilterChange("productId", e.target.value)}
              className="border border-gray-400 rounded-md h-11 text-gray-500"
              disabled={productsLoading || Boolean(productError)}
            >
              {productsLoading ? (
                <option>Product loading...</option>
              ) : productError ? (
                <option value="">{productError}</option>
              ) : (
                <>
                  <option value="">All products</option>
                  {productList.data.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </>
              )}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductVariantFilter;
