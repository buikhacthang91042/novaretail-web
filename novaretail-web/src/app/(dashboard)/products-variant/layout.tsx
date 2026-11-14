import PermissionGuard from "@/src/shared/components/auth/permission-guard";
import React from "react";

function ProductVariantLayout({ children }: { children: React.ReactNode }) {
  return (
    <PermissionGuard permission="productVariant.read">
      {children}
    </PermissionGuard>
  );
}

export default ProductVariantLayout;
