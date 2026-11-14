import ProductList from "@/src/features/products/components/product-list";
import ProductLayout from "./layout";

function Products() {
  return (
    <>
      <ProductLayout>
        <ProductList />
      </ProductLayout>
    </>
  );
}

export default Products;
