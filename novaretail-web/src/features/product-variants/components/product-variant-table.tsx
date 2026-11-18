import { BadgeStatus, Status } from "@/src/shared/utils/badge-status";
import { GetProductVariantListResponse } from "../types/product-variant-type";

import { formatDateTime } from "@/src/shared/utils/date.utils";
import { useRouter } from "next/navigation";

type Props = {
  productVariants: GetProductVariantListResponse["data"];
};

function ProductVariantTable({ productVariants }: Props) {
  const router = useRouter();
  return (
    <div className="rounded-lg  border border-gray-300 overflow-hidden">
      <table className="w-full border-collapse">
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
          </tr>
        </thead>
        <tbody>
          {productVariants.map((pv) => (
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductVariantTable;
