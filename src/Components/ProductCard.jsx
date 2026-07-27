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
      className="w-full cursor-pointer flex items-center justify-between border border-neutral-200 rounded-2xl p-4 hover:shadow-md transition"
    >
      <div className="flex items-center gap-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-12 h-12 object-cover rounded"
        />

        <p className="text-[#c8f400] font-semibold text-lg">
          ${product.price}
        </p>
      </div>

      <button
        onClick={handleAddToCart}
        className="w-11 h-11 rounded-xl bg-[#f4f8d4] flex items-center justify-center hover:bg-[#c8f400] transition"
      >
        <ShoppingBag
          size={18}
          className="text-[#b5e600]"
        />
      </button>
    </div>
  );
}
