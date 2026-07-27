import ProductCard from "./ProductCard";
import {Link} from "react-router"
export default function ProductBox({
  title,
  icon,
  products,
}) {
  return (
    <div className="bg-white rounded-3xl p-6  border border-neutral-200 shadow-sm">
      {/* Header */}

      <div className="flex justify-between items-center mb-6">
        <h2 className="font-bold text-2xl flex items-center gap-2">
          <span >{icon}</span>
          {title}
        </h2>

        <Link to="/shop">
        <button 
        className="text-lime-500 hover:text-lime-600">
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