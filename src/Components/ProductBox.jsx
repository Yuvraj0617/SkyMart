import ProductCard from "./ProductCard";
import {Link} from "react-router"
export default function ProductBox({
  title,
  icon,
  products,
}) {
  return (
    <div className="bg-white rounded-2xl border border-neutral-200 p-4 shadow-sm sm:p-6">
      {/* Header */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
          <span >{icon}</span>
          {title}
        </h2>

        <Link to="/shop">
        <button 
        className="whitespace-nowrap text-lime-500 hover:text-lime-600">
          See all →
        </button>
        </Link>
      </div>

      {/* Cards */}

      <div className="space-y-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}
