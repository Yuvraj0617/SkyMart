import { useContext } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { toast } from "react-toastify";
import { CartContext } from "../Context/Cart";

export default function CartDrawer({ isOpen, onClose }) {
  const {
    cartItems,
    cartTotal,
    clearCart,
    removeFromCart,
    updateQuantity,
  } = useContext(CartContext);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.info("Your cart is empty");
      return;
    }

    clearCart();
    toast.success("Checkout complete. Cart cleared.");
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm">
      <button
        aria-label="Close cart backdrop"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-[530px] flex-col border-l border-[#333333] bg-[#101010] text-white shadow-2xl">
        <header className="flex h-[72px] items-center justify-between border-b border-[#393939] px-4 sm:h-[78px] sm:px-6">
          <div className="flex items-center gap-3 sm:gap-5">
            <ShoppingBag size={26} className="text-[#c8f400]" />
            <h2 className="text-xl font-bold sm:text-2xl">Cart</h2>
          </div>
          <button
            aria-label="Close cart"
            onClick={onClose}
            className="rounded-lg p-2 text-[#8f95a3] transition hover:bg-white/10 hover:text-white"
          >
            <X size={24} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1b1b1b]">
                <ShoppingBag size={28} className="text-[#c8f400]" />
              </div>
              <h3 className="text-xl font-bold">Your cart is empty</h3>
              <p className="mt-2 max-w-xs text-sm text-[#8f95a3]">
                Add products from the shop to see them here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#303030] bg-[#181818] p-4"
                >
                  <div className="grid grid-cols-[72px_1fr] gap-3 sm:grid-cols-[100px_1fr_auto] sm:gap-5">
                    <div className="flex h-[72px] w-[72px] items-center justify-center rounded-lg bg-white p-2 sm:h-[100px] sm:w-[100px] sm:p-3">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="line-clamp-2 text-base font-bold text-white sm:truncate sm:text-xl">
                        {item.title}
                      </h3>

                      <div className="mt-4 inline-flex h-9 items-center rounded-full border border-[#242424] bg-[#090909] sm:mt-10">
                        <button
                          aria-label={`Decrease ${item.title} quantity`}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex h-9 w-10 items-center justify-center text-[#8f95a3] transition hover:text-white"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          aria-label={`Increase ${item.title} quantity`}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex h-9 w-10 items-center justify-center text-[#8f95a3] transition hover:text-white"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:flex-col sm:items-end">
                      <button
                        aria-label={`Remove ${item.title}`}
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-lg p-1 text-[#667085] transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={20} />
                      </button>

                      <div className="text-right">
                        <p className="text-xl font-extrabold text-[#c8f400]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-sm text-[#8990a3]">
                          ${item.price} each
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <footer className="border-t border-[#d8d8d8] px-4 py-5 sm:px-6 sm:py-7">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-xl font-semibold sm:text-2xl">Total</p>
            <p className="text-xl font-extrabold sm:text-2xl">${cartTotal.toFixed(2)}</p>
          </div>

          <button
            onClick={handleCheckout}
            className="h-13 w-full rounded-full bg-[#c8f400] text-lg font-bold text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[60px] sm:text-xl"
            disabled={cartItems.length === 0}
          >
            Checkout -&gt;
          </button>

          {cartItems.length > 0 && (
            <button
              onClick={() => {
                clearCart();
                toast.success("Cart cleared");
              }}
              className="mt-4 w-full text-sm text-[#8990a3] transition hover:text-white"
            >
              Clear cart
            </button>
          )}
        </footer>
      </aside>
    </div>
  );
}
