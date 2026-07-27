import { useContext } from "react";
import { ProductContext } from "../Context/Product";
import ProductBox from "./ProductBox";

export default function NewArrivals() {
  const { products } = useContext(ProductContext);

  const latest = products.slice(0, 5);

  return (
    <ProductBox
      title="New Arrivals"
      icon="⚡"
      products={latest}
    />
  );
}
