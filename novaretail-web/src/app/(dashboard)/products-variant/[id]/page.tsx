"use client";

import ProductInformationVariantDetailPage from "@/src/features/product-variants/components/product-variant-detail/product-information-variant-detail";
import ProductVariantDetailClient from "@/src/features/product-variants/components/product-variant-detail/product-variant-detail-client";
import StockInformationVariantDetailPage from "@/src/features/product-variants/components/product-variant-detail/stock-information-variant-detail";
import VariantAttributeVariantDetail from "@/src/features/product-variants/components/product-variant-detail/variant-attributes-variant-detail";
import { getProductVariantDetail } from "@/src/features/product-variants/services/product-variant-detail-service";
import { GetProductVariantDetailType } from "@/src/features/product-variants/types/product-variant-detail-type";
import { BadgeStatus, Status } from "@/src/shared/utils/badge-status";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function ProductVariantDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [dataDetail, setDataDetail] =
    useState<GetProductVariantDetailType | null>(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();

    const fetchProductVariantDetail = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getProductVariantDetail(id, controller.signal);
        setDataDetail(res);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return null;
        }
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Can Not Fetch Prodcut Variant Detail !");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };
    fetchProductVariantDetail();
    return () => controller.abort();
  }, [id]);
  return (
    <div className="p-10 flex flex-col">
      {loading ? (
        <span>Product Variant Loading...</span>
      ) : error ? (
        <span>{error}</span>
      ) : !dataDetail ? (
        <span>Can not get product variant data</span>
      ) : (
        <div className="flex flex-col gap-5">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-lg">Product Variant Detail</h1>
              <span className="text-gray-400">Duong dan lam sau</span>
            </div>
            <div className="flex gap-3">
              <div>
                <span
                  className={` rounded-full px-3 py-1 text-sm ${BadgeStatus(dataDetail.data.status as Status)}`}
                >
                  {dataDetail.data.status}
                </span>
              </div>
              <div>
                <span className="rounded-full bg-gray-200 px-3 py-1 font-medium text-sm">
                  SKU: {dataDetail.data.sku}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <label className="font-bold text-xl">{dataDetail.data.name}</label>
            <div>
              <span className="rounded-full px-4 py-1 text-sm bg-blue-100 text-blue-600 font-medium">
                Variant
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-md"> Cost Price</label>
              <span className="text-lg font-semibold">
                {dataDetail.data.costPrice}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-md"> Selling Price</label>
              <span className="text-lg font-semibold">
                {dataDetail.data.sellingPrice}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <ProductVariantDetailClient dataDetail={dataDetail} />
            <ProductInformationVariantDetailPage
              dataProduct={dataDetail.data.product}
            />
            <VariantAttributeVariantDetail
              dataAttribute={dataDetail.data.productVariantAttributes}
            />
            <StockInformationVariantDetailPage />
          </div>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => router.back()}
              className="font-semibold  cursor-pointer rounded-lg bg-gray-200 hover:bg-gray-300 px-4 py-1"
            >
              Back
            </button>
            <button
              onClick={() => router.push(`/products-variant/${id}/edit`)}
              className="font-semibold cursor-pointer rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-500 px-4 py-1"
            >
              Edit Variant
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductVariantDetail;
