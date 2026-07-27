import { ShoppingBag } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/Auth";
import { CartContext } from "../Context/Cart";

export default function ProductCard({ product }) {
  const { isAuthenticated } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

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
    <div
      onClick={() => navigate(`/products/${product.id}`)}
      className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-neutral-200 p-3 transition hover:shadow-md sm:p-4"
    >
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-12 w-12 shrink-0 rounded object-cover"
        />

        <p className="truncate text-base font-semibold text-[#c8f400] sm:text-lg">
          ${product.price}
        </p>
      </div>

      <button
        onClick={handleAddToCart}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f4f8d4] transition hover:bg-[#c8f400]"
      >
        <ShoppingBag
          size={18}
          className="text-[#b5e600]"
        />
      </button>
    </div>
  );
}
