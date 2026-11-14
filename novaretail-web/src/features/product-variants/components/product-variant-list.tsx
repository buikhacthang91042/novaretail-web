"use client";
import ProductVariantTable from "./product-variant-table";
import ProductVariantFilter from "./product-variant-filter";
import { useCallback, useEffect, useState } from "react";
import { GetProductResponse } from "../../products/types/product.types";
import {
  GetProductVariantListResponse,
  GetProductVariantQuery,
} from "../types/product-variant-type";
import { getProductList } from "../../products/services/product.service";
import { getProductVariantList } from "../services/product-variant-service";
import { Pagination } from "@/src/shared/components/ui/pagination";

function ProductVariantList() {
  const [products, setProducts] = useState<GetProductResponse>({
    data: [],
    meta: {
      page: 1,
      pageSize: 20,
      pageCount: 0,
      total: 0,
    },
  });
  const [productVariantList, setProductVariantList] =
    useState<GetProductVariantListResponse>();
  const [productsLoading, setProductsLoading] = useState(true);
  const [productError, setProductError] = useState("");
  const [filters, setFilters] = useState<GetProductVariantQuery>({
    page: 1,
    pageSize: 2,
    productId: "",
    search: "",
    status: "" as "" | "ACTIVE" | "ARCHIVED" | "INACTIVE",
  });

  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fetchProductVariant = useCallback(
    async (filters: GetProductVariantQuery, signal: AbortSignal) => {
      try {
        setLoading(true);
        setError("");
        const response = await getProductVariantList(filters, signal);
        setProductVariantList(response);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return null;
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Get Product Variant List Failed !");
        }
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchProductVariant(
      {
        search: debouncedSearch,
        page: filters.page,
        pageSize: filters.pageSize,
        productId: filters.productId,
        status: filters.status,
      },
      controller.signal,
    );
    return () => controller.abort();
  }, [
    debouncedSearch,
    filters.page,
    filters.pageSize,
    filters.status,
    filters.productId,
    fetchProductVariant,
  ]);

  useEffect(() => {
    const controller = new AbortController();
    const fetchProduct = async () => {
      setProductError("");
      setProductsLoading(true);

      try {
        const response = await getProductList({}, controller.signal);
        setProducts(response);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return null;
        if (error instanceof Error) {
          setProductError(error.message);
        } else {
          setProductError("Get Product List Failed");
        }
      } finally {
        if (!controller.signal.aborted) setProductsLoading(false);
      }
    };
    fetchProduct();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(filters.search), 1000);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const handleFilterChange = useCallback((patch: Partial<typeof filters>) => {
    setFilters((prev) => ({
      ...prev,
      ...patch,
      page: 1,
    }));
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setFilters((prev) => ({
      ...prev,
      page,
    }));
  }, []);

  return (
    <div className="flex flex-col p-10 gap-4">
      <div className="flex justify-between">
        <div className="flex flex-col">
          <h1 className="text-lg font-bold ">Products Variant</h1>
          <p className="text-gray-600 text-md">
            Manage your product variant catalog
          </p>
        </div>
      </div>
      <ProductVariantFilter
        filters={filters}
        productList={products}
        productsLoading={productsLoading}
        productError={productError}
        onFilterChange={handleFilterChange}
      />
      <div>
        {loading ? (
          <div className="animate-spin">Loading...</div>
        ) : error.length ? (
          <div className="text-red-600">{error}</div>
        ) : !productVariantList ? (
          <div className="text-red-600">Can not get product variant list</div>
        ) : productVariantList.data.length === 0 ? (
          <div>No data available</div>
        ) : (
          <div className="flex flex-col gap-3">
            <ProductVariantTable
              productVariants={productVariantList?.data ?? []}
            />

            <Pagination
              currentPage={productVariantList.meta.page}
              totalPages={productVariantList.meta.pageCount}
              onPageChange={handlePageChange}
              disabled={loading}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductVariantList;
