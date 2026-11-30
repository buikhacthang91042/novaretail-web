"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  GetProductVariantDetailType,
  UpdateProductVariantPayload,
} from "../types/product-variant-detail-type";
import { useRouter } from "next/navigation";
import { GetProductResponse } from "../../products/types/product.types";
import { AsteriskIcon } from "@/src/shared/components/ui/asterisk";
import { createProductVariant } from "../services/product-variant-service";

import { getProductList } from "../../products/services/product.service";
import {
  CreateProductVariantPayload,
  ProductVariantStatus,
} from "../types/product-variant-type";
import { getProductAttribute } from "../../product-attributes/services/product-attribute.service";
import { GetProductAttributeResponse } from "../../product-attributes/types/product-attributes-type";
import { updateProductVariant } from "../services/product-variant-detail-service";

type Props = {
  mode: "create" | "update";
  initialData?: GetProductVariantDetailType;
};

type ProductVariantFormValues = {
  productId: string;
  name: string;
  sku: string;
  barcode: string;
  costPrice: string;
  sellingPrice: string;
  status: ProductVariantStatus;
  attributes: {
    attributeId: string;
    name: string;
    value: string;
  }[];
};

type FormFieldKey = Exclude<keyof ProductVariantFormValues, "attributes">;
const initialFormData: ProductVariantFormValues = {
  barcode: "",
  costPrice: "",
  sellingPrice: "",
  name: "",
  sku: "",
  status: "ACTIVE",
  productId: "",
  attributes: [{ attributeId: "", name: "", value: "" }],
};

function ProductVariantCreateUpdateForm({ initialData, mode }: Props) {
  const router = useRouter();
  const createMode = mode === "create";
  const submitControllerRef = useRef<AbortController | null>(null);
  const mappingInitialData = (
    initialData?: GetProductVariantDetailType,
  ): ProductVariantFormValues => {
    if (!initialData) return initialFormData;
    const attributes = initialData.data.productVariantAttributes.map(
      (item) => ({
        attributeId: item.attribute.id,
        name: item.attribute.name,
        value: item.value,
      }),
    );

    return {
      productId: initialData.data.productId,
      name: initialData.data.name,
      barcode: initialData.data.barcode ?? "",
      costPrice: initialData.data.costPrice,
      sellingPrice: initialData.data.sellingPrice,
      sku: initialData.data.sku,
      status: initialData.data.status,
      attributes:
        attributes.length > 0
          ? attributes
          : [{ attributeId: "", name: "", value: "" }],
    };
  };
  const [formData, setFormData] = useState<ProductVariantFormValues>(() =>
    mappingInitialData(initialData),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [productList, setProductList] = useState<GetProductResponse>();
  const [productListLoading, setProductListLoading] = useState(true);
  const [productListError, setProductListError] = useState("");
  const [attributetList, setAttributetList] = useState<
    GetProductAttributeResponse["data"] | null
  >(null);
  const [attributeListLoading, setAttributeListLoading] = useState(true);
  const [attributeListError, setAttributeListError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const fetchProductList = async () => {
      setProductListError("");
      setProductListLoading(true);
      try {
        const response = await getProductList(undefined, controller.signal);
        setProductList(response);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        if (!controller.signal.aborted) {
          setProductListError(
            error instanceof Error
              ? error.message
              : "Can Not Get Product List !",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setProductListLoading(false);
        }
      }
    };

    fetchProductList();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const fetchProductAttribute = async () => {
      setAttributeListError("");
      setAttributeListLoading(true);
      try {
        const response = await getProductAttribute({}, controller.signal);
        setAttributetList(response.data);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        if (!controller.signal.aborted) {
          setAttributeListError(
            error instanceof Error
              ? error.message
              : "Can not fetch product attribute",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setAttributeListLoading(false);
        }
      }
    };
    fetchProductAttribute();
    return () => controller.abort();
  }, []);

  const rowData = [
    {
      key: "name",
      label: "Variant Name",
      value: formData.name,
      required: true,
    },
    { key: "sku", label: "SKU", value: formData.sku, required: true },
    { key: "barcode", label: "Barcode", value: formData.barcode },
    { key: "status", label: "Status", value: formData.status ?? "ACTIVE" },
    {
      key: "costPrice",
      label: "Cost Price",
      value: formData.costPrice,
      required: true,
    },
    {
      key: "sellingPrice",
      label: "Selling Price",
      value: formData.sellingPrice,
      required: true,
    },
  ];

  const handleChangeData = (key: FormFieldKey, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleAttributeChange = (
    key: "attributeId" | "value",
    index: number,
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      attributes: prev.attributes.map((item, i) =>
        i === index ? { ...item, [key]: value } : item,
      ),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    const controller = new AbortController();
    submitControllerRef.current = controller;
    try {
      const attributes = formData.attributes
        .filter(
          (att) => att.attributeId.trim() !== "" && att.value.trim() !== "",
        )
        .map((item) => ({
          attributeId: item.attributeId,
          value: item.value,
        }));

      const commonBody = {
        name: formData.name,
        sku: formData.sku,
        barcode: formData.barcode.trim() || null,
        costPrice: formData.costPrice,
        sellingPrice: formData.sellingPrice,
      };
      if (createMode) {
        const body: CreateProductVariantPayload = {
          ...commonBody,
          productId: formData.productId,
          ...(attributes.length > 0 && { attributes }),
        };
        await createProductVariant(body, controller.signal);
        router.push("/products-variant");
      } else {
        const body: UpdateProductVariantPayload = {
          ...commonBody,
          attributes: attributes,

          status: formData.status,
        };
        if (!initialData?.data.id) {
          throw new Error("Product Variant ID is required");
        }
        await updateProductVariant(
          initialData.data.id,
          body,
          controller.signal,
        );
        router.push(`/products-variant/${initialData.data.id}`);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }
      if (!controller.signal.aborted) {
        const message =
          error instanceof Error
            ? error.message
            : "Can Not Create New Product Variant";
        setSubmitError(message);
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsSubmitting(false);
      }
      if (submitControllerRef.current === controller) {
        submitControllerRef.current = null;
      }
    }
  };

  const handleAddAttribute = () => {
    setFormData((prev) => ({
      ...prev,
      attributes: [
        ...prev.attributes,
        {
          attributeId: "",
          name: "",
          value: "",
        },
      ],
    }));
  };

  const handleRemoveAttribute = (index: number) => {
    setFormData((prev) => {
      const newAttributes = prev.attributes.filter((_, i) => i !== index);
      return {
        ...prev,
        attributes:
          newAttributes.length > 0
            ? newAttributes
            : [{ attributeId: "", name: "", value: "" }],
      };
    });
  };

  const isAttributeSelected = (attributeId: string, currentIndex: number) => {
    return formData.attributes.some(
      (item, index) =>
        index !== currentIndex && item.attributeId === attributeId,
    );
  };
  useEffect(() => {
    return () => submitControllerRef.current?.abort();
  }, []);

  return (
    <form onSubmit={handleSubmit}>
      <div className="p-10">
        <div className="flex flex-col">
          <h1 className="text-lg font-bold">Create Product Variant</h1>
          <span>Duong dan lam sau</span>
        </div>
        <label className="text-gray-400">
          {createMode
            ? "Create a new variant for an existing product"
            : "Update a variant for an existing product"}
        </label>
        <hr className="h-px my-4 bg-gray-200 border-0" />
        <div className="flex flex-col gap-10">
          <section>
            <h2 className="font-semibold text-xl">Basic Information</h2>
            <div className="flex flex-col gap-1 pt-4">
              <label>
                Product <AsteriskIcon />
              </label>
              <select
                value={formData.productId}
                onChange={(e) => handleChangeData("productId", e.target.value)}
                className="rounded-lg p-3 border border-gray-300"
                disabled={productListLoading || productListError.length > 0}
                required={true}
              >
                <option value={""}>Select Product</option>
                {productList?.data.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
              {productListError && (
                <p className="text-red-600 font-semibold text-md">
                  {productListError}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {rowData.map((row) => {
                return (
                  <div key={row.key} className="flex flex-col gap-1">
                    <label>
                      {row.label} {row.required && <AsteriskIcon />}
                    </label>
                    {row.key === "status" ? (
                      <select
                        value={row.value || ""}
                        onChange={(e) =>
                          handleChangeData(
                            row.key as FormFieldKey,
                            e.target.value,
                          )
                        }
                        className="rounded-lg p-3 border border-gray-300"
                      >
                        <option value={"ACTIVE"}>Active</option>
                        <option value={"INACTIVE"}>Inactive</option>
                        <option value={"ARCHIVED"}>Archived</option>
                      </select>
                    ) : (
                      <input
                        value={row.value || ""}
                        className="rounded-lg p-3 border border-gray-300"
                        onChange={(e) =>
                          handleChangeData(
                            row.key as FormFieldKey,
                            e.target.value,
                          )
                        }
                        required={row.required}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </section>
          <hr className="h-px bg-gray-200 border-0" />
          <section className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-xl">Variant Attributes</h2>
              <span className="px-2 bg-gray-200 font-medium rounded-full text-sm text-center ">
                Optional
              </span>
            </div>
            <div>
              <p className="text-gray-400 text-md">
                Select attributes and enter their corresponding values.
              </p>
            </div>
            {formData.attributes.map((attribute, index) => (
              <div
                key={index}
                className="flex flex-col border  border-gray-300 rounded-lg p-4"
              >
                <div className="grid grid-cols-2 gap-3 pt-4  ">
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-500">Attribute</label>
                    <select
                      value={attribute.attributeId}
                      className="rounded-lg p-3 border border-gray-300"
                      onChange={(e) =>
                        handleAttributeChange(
                          "attributeId",
                          index,
                          e.target.value,
                        )
                      }
                      disabled={
                        attributeListLoading || attributeListError.length > 0
                      }
                    >
                      <option value="">Select Attribute</option>
                      {attributetList?.map((att) => (
                        <option
                          key={att.id}
                          value={att.id}
                          disabled={isAttributeSelected(att.id, index)}
                        >
                          {att.name}
                          {isAttributeSelected(att.id, index)
                            ? "(Selected)"
                            : ""}
                        </option>
                      ))}
                    </select>
                    {attributeListError && (
                      <p className="text-red-400">{attributeListError}</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-gray-500">Value</label>
                    <input
                      type="text"
                      onChange={(e) =>
                        handleAttributeChange("value", index, e.target.value)
                      }
                      value={attribute.value}
                      className="border border-gray-300 rounded-lg py-2.5 px-2"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-2 text-sm ">
                  <button
                    type="button"
                    onClick={() => handleRemoveAttribute(index)}
                    className="text-red-600 cursor-pointer bg-red-100 rounded-lg px-2 py-1 hover:bg-red-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="flex justify-between">
              <button onClick={handleAddAttribute} className="" type="button">
                + Add Attribute
              </button>
              <span className="text-gray-500 text-sm">
                Example: Color, Storage
              </span>
            </div>
          </section>
          <hr className="h-px  bg-gray-200 border-0" />

          <section className="flex justify-between">
            <div>
              {submitError && (
                <p className="text-red-600 font-semibold text-md">
                  {submitError}
                </p>
              )}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.back()}
                className="bg-gray-100 font-medium rounded-lg p-2 cursor-pointer hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-500 text-white  font-semibold rounded-lg p-2 cursor-pointer hover:bg-blue-600"
                disabled={isSubmitting}
              >
                {createMode
                  ? isSubmitting
                    ? "Creating..."
                    : "Create Variant"
                  : "Update Variant"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}

export default ProductVariantCreateUpdateForm;
