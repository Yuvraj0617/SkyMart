import { ShoppingCart, Star } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/Auth";
import { CartContext } from "../Context/Cart";

const categoryLabels = {
  smartphones: "Electronics",
  laptops: "Electronics",
  tablets: "Electronics",
  "mobile-accessories": "Electronics",
  "mens-shirts": "Clothing",
  "mens-shoes": "Clothing",
  tops: "Clothing",
  "womens-dresses": "Clothing",
  "womens-shoes": "Clothing",
  furniture: "Furniture",
  "home-decoration": "Furniture",
  "kitchen-accessories": "Home",
  groceries: "Home",
  "skin-care": "Home",
  fragrances: "Home",
  beauty: "Home",
};

function formatCategory(category) {
  if (categoryLabels[category]) {
    return categoryLabels[category];
  }

  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function ShopProductCard({ product }) {
  const { isAuthenticated } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const rating = Math.round(product.rating);
  const category = formatCategory(product.category);
  const reviews = product.reviews?.length || Math.round(product.rating * 25);

  const handleAddToCart = (event) => {
    event.stopPropagation();

    if (!isAuthenticated) {
      toast.error("Please login to add products");
      navigate("/login");
      return;
    }

    addToCart(product);
    toast.success(`${product.title} added to cart`);
  };

  return (
    <article
      onClick={() => navigate(`/products/${product.id}`)}
      className="cursor-pointer overflow-hidden rounded-3xl border border-[#2a2a2a] bg-[#0f0f0f] transition hover:-translate-y-1 hover:border-[#c8f400]/60"
    >
      <div className="relative flex aspect-[1.12] items-center justify-center bg-white p-7">
        <span className="absolute left-4 top-4 rounded-full bg-[#696969] px-3 py-1 text-[11px] font-semibold text-white">
          {category}
        </span>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="p-5">
        <p className="mb-3 text-xs font-semibold tracking-wide text-[#5f5f5f]">
          {category}
        </p>

        <h3 className="min-h-12 text-base font-bold leading-6 text-[#d7d7d7]">
          {product.title}
        </h3>

        <div className="mt-3 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={14}
              className={
                index < rating
                  ? "fill-[#ffc400] text-[#ffc400]"
                  : "fill-[#353535] text-[#353535]"
              }
            />
          ))}
          <span className="ml-1 text-xs text-[#666666]">({reviews})</span>
        </div>

        <div className="my-4 h-px bg-[#dedede]" />

        <div className="flex items-center justify-between gap-3">
          <p className="text-xl font-extrabold text-[#c8f400]">
            ${product.price}
          </p>
          <button
            onClick={handleAddToCart}
            className="flex h-9 items-center gap-2 rounded-full bg-[#c8f400] px-4 text-sm font-semibold text-black transition hover:bg-lime-300"
          >
            <ShoppingCart size={15} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
