import React from "react";
import { GetProductVariantDetailType } from "../../types/product-variant-detail-type";

type Props = {
  dataAttribute: GetProductVariantDetailType["data"]["productVariantAttributes"];
};
function VariantAttributeVariantDetail({ dataAttribute }: Props) {
  return (
    <div className="flex flex-col border border-gray-400 p-4 py-6 gap-2 rounded-lg">
      <h1 className="text-xl font-bold px-3">Variant Attributes</h1>
      <div className="grid grid-cols-4  gap-6 p-4">
        {dataAttribute.map((row) => (
          <div key={row.attribute.code} className="flex flex-col ">
            <label className="text-lg text-gray-600">
              {row.attribute.name}
            </label>
            <span className="font-semibold">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VariantAttributeVariantDetail;
