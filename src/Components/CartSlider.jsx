import React, { useContext, useState } from "react";
import { Auth } from "../context/Mycontex";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { toast } from "react-toastify";

const CartSlider = () => {
  const {
    cart,
    showCart,
    setShowCart,
    increment,
    decrement,
    deleteItem,
    clearCart,
    total,
    totalItems,
  } = useContext(Auth);

  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      clearCart();
      setShowCart(false);
      toast.success("🎉 Order Placed Successfully! Thank you for shopping with SkyMart.", {
        position: "top-center",
        autoClose: 4000,
      });
    }, 1200);
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div
        onClick={() => setShowCart(false)}
        className={`fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 transition-opacity duration-300 ${
          showCart ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Cart Slider Panel - SLIDING FROM LEFT */}
      <aside
        className={`fixed top-0 left-0 h-full w-full sm:w-[420px] bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-out ${
          showCart ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-wide">Your Cart</h2>
              <p className="text-xs text-blue-100">
                {totalItems} {totalItems === 1 ? "item" : "items"} selected
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowCart(false)}
            className="p-2 rounded-full hover:bg-white/20 text-white transition-colors duration-200 cursor-pointer"
            aria-label="Close Cart"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-blue-50 px-5 py-2.5 border-b border-blue-100 flex items-center gap-2 text-xs font-medium text-blue-800">
          <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
          <span>
            {total >= 50
              ? "🎉 You unlocked FREE Express Shipping!"
              : `Add $${(50 - total).toFixed(2)} more for FREE Express Shipping`}
          </span>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 shadow-inner">
                <ShoppingBag className="w-12 h-12" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Your cart is empty</h3>
              <p className="text-sm text-gray-500 max-w-xs">
                Looks like you haven't added any products to your cart yet. Explore our top products now!
              </p>
              <button
                onClick={() => setShowCart(false)}
                className="mt-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200 cursor-pointer flex items-center gap-2"
              >
                <span>Start Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const itemTotal = (item.price * item.quantity).toFixed(2);
              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-100 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all duration-200 flex gap-4 items-center group relative overflow-hidden"
                >
                  {/* Product Image */}
                  <div className="w-20 h-20 bg-gray-50 rounded-xl p-2 flex items-center justify-center shrink-0 border border-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 text-sm line-clamp-1 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      ${item.price?.toFixed(2)} each
                    </p>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                        <button
                          onClick={() => decrement(item.id)}
                          className="px-2.5 py-1 text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 py-0.5 text-xs font-bold text-gray-800 min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => increment(item.id)}
                          className="px-2.5 py-1 text-gray-600 hover:bg-green-50 hover:text-green-600 transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-gray-900 ml-auto">
                        ${itemTotal}
                      </span>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-gray-100 bg-slate-50 space-y-4 shadow-inner">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-semibold text-gray-800">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Estimated Shipping</span>
                <span className="font-semibold text-green-600">
                  {total >= 50 ? "FREE" : "$4.99"}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between text-lg font-bold text-gray-900">
                <span>Total Amount</span>
                <span className="text-blue-600">${(total + (total >= 50 ? 0 : 4.99)).toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing Order...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Proceed to Checkout</span>
                  </>
                )}
              </button>

              <div className="flex justify-between items-center text-xs text-gray-500 px-1 pt-1">
                <button
                  onClick={() => {
                    clearCart();
                    toast.info("Cart cleared");
                  }}
                  className="hover:text-red-500 underline transition-colors cursor-pointer"
                >
                  Clear Cart
                </button>
                <span>30-Day Money Back Guarantee</span>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartSlider;
