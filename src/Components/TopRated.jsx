import { useContext } from "react";
import { ProductContext } from "../Context/Product";
import ProductBox from "./ProductBox";

export default function TopRated() {
  const { products } = useContext(ProductContext);
  const topRated = products.filter((product) => product.rating >= 4.5).slice(0, 5);

  return <ProductBox title="Top Rated" icon="⭐" products={topRated} />;
}
