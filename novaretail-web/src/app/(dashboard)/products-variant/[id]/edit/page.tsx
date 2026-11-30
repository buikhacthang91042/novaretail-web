"use client";
import ProductVariantCreateUpdateForm from "@/src/features/product-variants/components/product-variant-create-update-form";
import { getProductVariantDetail } from "@/src/features/product-variants/services/product-variant-detail-service";
import { GetProductVariantDetailType } from "@/src/features/product-variants/types/product-variant-detail-type";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

function EditProductVariantPage() {
  const params = useParams<{ id: string }>();
  const [variantLoading, setVariantLoading] = useState(true);
  const [variantError, setVariantError] = useState("");
  const [variantDetail, setVariantDetail] =
    useState<GetProductVariantDetailType>();
  const id = params.id;

  useEffect(() => {
    const controller = new AbortController();
    const fetchVariantDetail = async () => {
      setVariantError("");
      setVariantLoading(true);
      try {
        const response = await getProductVariantDetail(id, controller.signal);
        setVariantDetail(response);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        } else {
          const message =
            error instanceof Error
              ? error.message
              : "Can Not Fetch Product Variant Detail";
          setVariantError(message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setVariantLoading(false);
        }
      }
    };
    fetchVariantDetail();
    return () => controller.abort();
  }, [id]);
  if (variantLoading) {
    return <div>Loading product variant</div>;
  }
  if (variantError) {
    return <div>{variantError}</div>;
  }
  if (!variantDetail) {
    return <div>Product Variant Not Found</div>;
  }
  return (
    <ProductVariantCreateUpdateForm
      key={variantDetail.data.id}
      mode="update"
      initialData={variantDetail}
    />
  );
}

export default EditProductVariantPage;
