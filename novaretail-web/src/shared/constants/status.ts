export type ProductVariantStatusType = "" | "ACTIVE" | "INACTIVE" | "ARCHIVED";

export const ProductVariantStatus = [
  { label: "ALL STATUS", value: "" },
  { label: "ACTIVE", value: "ACTIVE" },
  { label: "INACTIVE", value: "INACTIVE" },
  { label: "ARCHIVED", value: "ARCHIVED" },
] satisfies {
  label: string;
  value: ProductVariantStatusType;
}[];
