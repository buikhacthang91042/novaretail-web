import React from "react";
import ProductVariantLayout from "./layout";
import ProductVariantList from "@/src/features/product-variants/components/product-variant-list";

function ProductVariantPage() {
  return (
    <>
      <ProductVariantLayout>
        <ProductVariantList />
      </ProductVariantLayout>
    </>
  );
}

export default ProductVariantPage;
