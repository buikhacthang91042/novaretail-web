import { BadgeStatus, Status } from "@/src/shared/utils/badge-status";
import { GetProductVariantListResponse } from "../types/product-variant-type";

import { formatDateTime } from "@/src/shared/utils/date.utils";
import { useRouter } from "next/navigation";
import { deleteProductVariant } from "../services/product-variant-detail-service";
import { useRef, useState } from "react";

type Props = {
  productVariants: GetProductVariantListResponse["data"];
};

function ProductVariantTable({ productVariants }: Props) {
  const router = useRouter();
  const [variantsList, setVariantsList] = useState(productVariants);
  const [deleteError, setDeleteError] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);
  const controllerUseRef = useRef<AbortController | null>(null);
  const handleDeleteProductVariant = async (id: string) => {
    setDeleteError("");
    setDeleteLoading(true);
    const controller = new AbortController();
    controllerUseRef.current = controller;
    try {
      await deleteProductVariant(id, controller.signal);
      setVariantsList((prev) => prev.filter((v) => v.id !== id));
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      } else {
        const message =
          error instanceof Error
            ? error.message
            : "Can Not Delete Product Variant";
        setDeleteError(message);
      }
    } finally {
      if (!controller.signal.aborted) {
        setDeleteLoading(false);
        if (controllerUseRef.current === controller)
          controllerUseRef.current = null;
      }
    }
  };
  return (
    <div className=" relative rounded-lg border border-gray-300 overflow-hidden">
      <table
        className={`w-full border-collapse ${deleteLoading ? "pointer-events-none opacity-50" : ""}`}
      >
        <thead className="">
          <tr className="text-gray-600 text-sm border-b border-gray-300 bg-gray-100 ">
            <th className="p-5 text-left">Name</th>
            <th className="p-5 text-left">Barcode</th>
            <th className="p-5 text-left">SKU</th>
            <th className="p-5 text-left">Status</th>
            <th className="p-5 text-left">Cost Price</th>
            <th className="p-5 text-left">Selling Price</th>
            <th className="p-5 text-left">Created At</th>
            <th className="p-5 text-left">Variant</th>
            <th className="p-5 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {variantsList.map((pv) => (
            <tr
              key={pv.id}
              onClick={() => router.push(`/products-variant/${pv.id}`)}
              className="border-b border-gray-300 last:border-b-0 hover:bg-gray-100 text-sm transition-colors ease-in-out duration-200 cursor-pointer"
            >
              <td className="p-5">{pv.name}</td>
              <td className="p-5">{pv.barcode ?? "-"}</td>
              <td className="p-5">{pv.sku}</td>
              <td className="p-5">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${BadgeStatus(
                    pv.status as Status,
                  )}`}
                >
                  {pv.status}
                </span>
              </td>
              <td className="p-5">{pv.costPrice}</td>
              <td className="p-5">{pv.sellingPrice}</td>
              <td className="p-5">{formatDateTime(pv.createdAt)}</td>
              <td className="p-5">
                {pv.productVariantAttributes.length > 0
                  ? pv.productVariantAttributes.map((pva) => (
                      <div key={pva.attribute.name}>
                        {pva.attribute.name}: {pva.value}
                      </div>
                    ))
                  : "-"}
              </td>
              <td>
                <div>
                  <button
                    disabled={deleteLoading}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteProductVariant(pv.id);
                    }}
                    className="rounded-lg px-2 py-1 hover:bg-red-700 bg-red-600 text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {deleteError && (
        <span className="text-red-500 font-semibold">{deleteError}</span>
      )}
    </div>
  );
}

export default ProductVariantTable;
