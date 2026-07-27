import ShopProductCard from "./ShopProductCard";

export default function RelatedProductsSection({ relatedProducts }) {
  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="mt-20">
      <h2 className="mb-6 text-2xl font-extrabold">Related Products</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {relatedProducts.map((item) => (
          <ShopProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
