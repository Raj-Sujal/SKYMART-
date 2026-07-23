import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { Auth } from "../context/Mycontex";
import { ShoppingCart, ShoppingBag, LogOut, User, Sparkles } from "lucide-react";
import { toast } from "react-toastify";

const Navbar = () => {
  const { setLoggedInUser, loggedInUser, totalItems, setShowCart, showCart } =
    useContext(Auth);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    toast.info("Logged out successfully");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <NavLink
          to="/main"
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform duration-300">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              SkyMart
            </span>
            <span className="text-[10px] font-semibold text-gray-400 -mt-1 tracking-widest uppercase flex items-center gap-1">
              <span>Premium Shop</span>
              <Sparkles className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
            </span>
          </div>
        </NavLink>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60 shadow-inner">
          <NavLink
            to="/main"
            end
            className={({ isActive }) =>
              `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/main/cart"
            className={({ isActive }) =>
              `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
              }`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/main/about"
            className={({ isActive }) =>
              `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
              }`
            }
          >
            About
          </NavLink>
        </nav>

        {/* Right Actions: Cart & User Logout */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Left Slider Cart Toggle Button */}
          <button
            onClick={() => setShowCart(!showCart)}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-50 hover:bg-blue-100/80 text-blue-700 font-medium text-sm border border-blue-200/60 transition-all duration-200 active:scale-95 cursor-pointer shadow-xs"
            title="Open Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5 text-blue-600" />
            <span className="hidden sm:inline font-semibold">Cart</span>
            {totalItems > 0 && (
              <span className="ml-1 px-2 py-0.5 text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full animate-bounce shadow-xs">
                {totalItems}
              </span>
            )}
          </button>

          {/* Logged in User Profile indicator */}
          {loggedInUser && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span className="max-w-[100px] truncate">
                {loggedInUser.name || loggedInUser.email?.split("@")[0] || "User"}
              </span>
            </div>
          )}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white px-4 py-2.5 rounded-full font-medium text-sm shadow-md shadow-red-500/20 hover:shadow-red-500/35 transition-all duration-200 cursor-pointer active:scale-95"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;