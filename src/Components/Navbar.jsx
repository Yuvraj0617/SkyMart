import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { Zap, ShoppingCart, LogOut, Menu, X } from "lucide-react";
import { AuthContext } from "../Context/Auth";
import { CartContext } from "../Context/Cart";
import { toast } from "react-toastify";
import CartDrawer from "./CartDrawer";


export default function Navbar() {
  const { user, isAuthenticated, logoutUser } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const name = user?.name || "Demo";
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "cursor-pointer text-[#c8f400]"
      : "cursor-pointer text-[#968d8d] hover:text-white";

  const handleLogout = () => {
    logoutUser();
    toast.success("Logged out");
    setIsMenuOpen(false);
    navigate("/login");
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#1f1f1f] bg-black/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <button
            onClick={() => {
              navigate("/home");
              setIsMenuOpen(false);
            }}
            className="flex min-w-0 items-center gap-2"
          >
          <div className="flex items-center justify-center h-11 w-11 rounded-lg bg-[#c8f400]">
            <Zap className="h-6 w-6 text-black fill-black" />
          </div>
          <span className="truncate text-2xl font-bold text-white">
            Sky<span className="text-[#c8f400]">Mart</span>
          </span>
          </button>

          <nav className="hidden items-center gap-7 font-semibold md:flex">
            <NavLink to="/home" className={navLinkClass}>Home</NavLink>
            <NavLink to="/shop" className={navLinkClass}>Shop</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => navigate(isAuthenticated ? "/home" : "/login")}
              className="hidden max-w-[180px] rounded-xl text-[#d7d7d7] bg-[#201f1f] px-3 py-2 sm:flex items-center gap-2 border border-[#3a3a3a] cursor-pointer"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#c8f400] font-bold text-black">
                {name.charAt(0)}
              </span>
              <span className="truncate">{name}</span>
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-xl text-[#968d8d] bg-[#111111] px-3 py-2 flex items-center gap-2 border border-[#3a3a3a]"
              aria-label="Open cart"
            >
              <ShoppingCart color="#ffffff" size={20} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c8f400] px-1 text-xs font-bold text-black">
                  {cartCount}
                </span>
              )}
            </button>
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="hidden rounded-xl text-[#968d8d] bg-[#111111] px-3 py-2 sm:flex items-center gap-2 border border-[#3a3a3a] hover:border-red-500 hover:text-red-800 hover:bg-red-300 transition-colors cursor-pointer"
                aria-label="Log out"
              >
                <LogOut size={20} />
              </button>
            )}
            <button
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex rounded-xl border border-[#3a3a3a] bg-[#111111] p-2 text-white md:hidden"
              aria-label="Toggle navigation"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="border-t border-[#1f1f1f] px-4 pb-4 md:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col gap-2 pt-3 text-base font-semibold">
              <NavLink onClick={() => setIsMenuOpen(false)} to="/home" className={navLinkClass}>Home</NavLink>
              <NavLink onClick={() => setIsMenuOpen(false)} to="/shop" className={navLinkClass}>Shop</NavLink>
              <NavLink onClick={() => setIsMenuOpen(false)} to="/about" className={navLinkClass}>About</NavLink>
            </nav>
            <div className="mx-auto mt-4 flex max-w-7xl items-center gap-3 sm:hidden">
              <button
                onClick={() => {
                  navigate(isAuthenticated ? "/home" : "/login");
                  setIsMenuOpen(false);
                }}
                className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#3a3a3a] bg-[#201f1f] px-3 py-2 text-[#d7d7d7]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#c8f400] font-bold text-black">
                  {name.charAt(0)}
                </span>
                <span className="truncate">{name}</span>
              </button>
              {isAuthenticated && (
                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-[#3a3a3a] bg-[#111111] p-3 text-[#968d8d]"
                  aria-label="Log out"
                >
                  <LogOut size={20} />
                </button>
              )}
            </div>
          </div>
        )}
      </header>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
