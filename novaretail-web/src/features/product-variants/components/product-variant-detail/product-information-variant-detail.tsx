import { GetProductVariantDetailType } from "../../types/product-variant-detail-type";

type Props = {
  dataProduct: GetProductVariantDetailType["data"]["product"];
};
function ProductInformationVariantDetailPage({ dataProduct }: Props) {
  const rowData = [
    {
      label: "Product",
      value: dataProduct.name,
    },
    {
      label: "Brand",
      value: dataProduct.brand.name,
    },
    {
      label: "Category",
      value: dataProduct.category.name,
    },
  ];
  return (
    <div className="flex flex-col border border-gray-400 p-4 py-6 gap-2 rounded-lg">
      <h1 className="text-xl font-bold px-3">Product Information</h1>
      <table className="w-full border-collapse">
        <colgroup>
          <col className="w-1/3" />
          <col className="w-2/3" />
        </colgroup>
        <thead>
          <tr className="border-b border-gray-400">
            <th className="text-left font-semibold p-3 ">Field</th>
            <th className="text-left font-semibold p-3">Value</th>
          </tr>
        </thead>
        <tbody>
          {rowData.map((row) => (
            <tr
              key={row.label}
              className="border-b border-gray-400 last:border-b-0"
            >
              <td className="p-3">{row.label}</td>
              <td className="p-3">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductInformationVariantDetailPage;
