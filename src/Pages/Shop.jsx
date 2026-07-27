import { useContext, useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import ShopProductCard from "../Components/ShopProductCard";
import { ProductContext } from "../Context/Product";

function formatCategory(category) {
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function Shop() {
  const { products, loading, error } = useContext(ProductContext);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  const categories = useMemo(() => {
    return [...new Set(products.map((product) => product.category))].sort();
  }, [products]);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products
      .filter((product) => {
        const matchesCategory = category === "all" || product.category === category;
        const matchesSearch =
          !query ||
          product.title.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.brand?.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        if (sort === "rating") return b.rating - a.rating;
        return b.rating - a.rating || b.discountPercentage - a.discountPercentage;
      });
  }, [products, search, category, sort]);

  return (
    <div className="text-white">
      <main className="px-4 pb-16 pt-12 sm:px-6 lg:px-[7.6vw]">
        <section>
          <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">
            All Products
          </h1>
          <p className="mt-3 text-base text-[#8a8f98]">
            {visibleProducts.length} products found
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-[#dcdcdc] p-4">
          <div className="grid gap-4 lg:grid-cols-[1fr_185px_205px]">
            <label className="relative block">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#787878]"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                className="h-11 w-full rounded-2xl border border-[#303030] bg-[#1c1c1c] pl-12 pr-4 text-sm font-medium text-white outline-none transition placeholder:text-[#777777] focus:border-[#c8f400]"
              />
            </label>

            <label className="relative block">
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-11 w-full appearance-none rounded-2xl border border-[#303030] bg-[#1c1c1c] px-5 pr-10 text-sm font-semibold text-white outline-none transition focus:border-[#c8f400]"
              >
                <option value="all">All Categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {formatCategory(item)}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6f6f6f]"
              />
            </label>

            <label className="relative block">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="h-11 w-full appearance-none rounded-2xl border border-[#303030] bg-[#1c1c1c] px-5 pr-10 text-sm font-semibold text-white outline-none transition focus:border-[#c8f400]"
              >
                <option value="featured">Featured</option>
                <option value="rating">Top Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6f6f6f]"
              />
            </label>
          </div>
        </section>

        {loading && (
          <p className="mt-10 rounded-2xl border border-[#303030] bg-[#101010] p-6 text-[#a6a6a6]">
            Loading products...
          </p>
        )}

        {error && (
          <p className="mt-10 rounded-2xl border border-red-500/50 bg-red-500/10 p-6 text-red-200">
            Unable to load products. Please try again.
          </p>
        )}

        {!loading && !error && (
          <section className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {visibleProducts.map((product) => (
              <ShopProductCard key={product.id} product={product} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
