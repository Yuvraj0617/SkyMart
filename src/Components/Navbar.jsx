import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { Zap, ShoppingCart, LogOut } from "lucide-react";
import { AuthContext } from "../Context/Auth";
import { CartContext } from "../Context/Cart";
import { toast } from "react-toastify";
import CartDrawer from "./CartDrawer";


export default function Navbar() {
  const { user, isAuthenticated, logoutUser } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();
  const name = user?.name || "Demo";
  const navLinkClass = ({ isActive }) =>
    isActive ? "cursor-pointer text-[#c8f400]" : "cursor-pointer hover:text-white";

  const handleLogout = () => {
    logoutUser();
    toast.success("Logged out");
    navigate("/login");
  };

  return (
    <>
    <div className=" flex w-full justify-around gap-8 p-3">
   
        <div className="flex items-center gap-2 ">
          <div className="flex items-center justify-center h-11 w-11 rounded-lg bg-[#c8f400]">
            <Zap className="h-6 w-6 text-black fill-black" />
          </div>
          <span className="text-2xl font-bold text-white">
            Sky<span className="text-[#c8f400]">Mart</span>
          </span>
        </div>
      
      <div className="list-none flex gap-7 items-center text-[#968d8d] font-semibold">
        <NavLink to="/home" className={navLinkClass}>Home</NavLink>
        <NavLink to="/shop" className={navLinkClass}>Shop</NavLink>
        <NavLink to="/about" className={navLinkClass}>About</NavLink>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(isAuthenticated ? "/home" : "/login")}
          className=" max-w-max rounded-xl h-full text-[#d7d7d7] bg-[#201f1f] px-4 py-2 flex items-center gap-2 border border-[#3a3a3a] cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#c8f400] font-bold text-black">
            {name.charAt(0)}
          </span>
          {name}
        </button>
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative max-w-max rounded-xl h-full text-[#968d8d] bg-[#111111] px-3 py-2 flex items-center gap-2 border border-[#3a3a3a]"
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
            className=" max-w-max rounded-xl h-full text-[#968d8d] bg-[#111111] px-3 py-2 flex items-center gap-2 border border-[#3a3a3a] hover:border-red-500 hover:text-red-800 hover:bg-red-300 transition-colors cursor-pointer"
          >
            <LogOut size={20} />
          </button>
        )}
      </div>
    </div>
    <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
