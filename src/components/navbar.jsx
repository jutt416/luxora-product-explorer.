
import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const location = useLocation();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const isActive = (path) =>
    location.pathname === path
      ? "text-white bg-white/15"
      : "text-purple-200 hover:text-white hover:bg-white/10";

  return (
    <nav className="sticky top-0 z-50 bg-[#190D2B] text-white shadow-xl shadow-purple-950/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="h-20 flex justify-between items-center">

          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-400 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <span className="text-white text-2xl font-bold">L</span>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-[3px]">
                LUX<span className="text-purple-400">ORA</span>
              </h1>

              <p className="text-[10px] uppercase tracking-[3px] text-purple-300">
                The Art of Luxury Shopping
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${isActive("/")}`}
            >
              Home
            </Link>

            <Link
              to="/cart"
              className={`relative px-4 py-2 rounded-lg text-sm font-medium transition ${isActive("/cart")}`}
            >
              <span className="flex items-center gap-2">
                <span>Cart</span>
                <span className="bg-purple-500 text-white text-xs min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              </span>
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
