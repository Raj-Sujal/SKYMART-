import React, { useContext } from "react";
import { Auth } from "../context/Mycontex";
import { ShoppingCart, Zap, Star, ShieldCheck, Truck } from "lucide-react";

const CartCard = ({ product }) => {
  const { addToCart, buyNow } = useContext(Auth);

  if (!product) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden max-w-4xl w-full mx-auto my-4 p-6 sm:p-8">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Product Image */}
        <div className="bg-slate-50/80 rounded-2xl p-8 flex items-center justify-center border border-slate-100 h-72 sm:h-96 relative group">
          <img
            src={product.image}
            alt={product.title}
            className="h-full max-h-80 object-contain group-hover:scale-105 transition-transform duration-300"
          />
          {product.category && (
            <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-blue-700 px-3.5 py-1 rounded-full text-xs font-bold border border-blue-100 shadow-xs capitalize">
              {product.category}
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-between space-y-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {product.title}
            </h2>

            {product.rating && (
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full text-xs font-bold text-amber-700">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating.rate}</span>
                  <span className="text-amber-500 font-normal">
                    ({product.rating.count} reviews)
                  </span>
                </div>
                <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  In Stock
                </span>
              </div>
            )}

            <p className="text-slate-600 text-sm leading-relaxed mt-4 line-clamp-3">
              {product.description}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900">
                ${product.price?.toFixed(2)}
              </span>
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" /> Free Express Shipping
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => addToCart(product, true)}
                className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 px-6 py-3.5 rounded-2xl font-bold text-sm border border-blue-200/70 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-95 shadow-xs"
              >
                <ShoppingCart className="w-4 h-4 text-blue-600" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={() => buyNow(product)}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-md shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-95"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
