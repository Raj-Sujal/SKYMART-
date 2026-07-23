import React, { useContext, useEffect, useState } from "react";
import { Auth } from "../context/Mycontex";
import axios from "axios";
import {
  ShoppingCart,
  Zap,
  Star,
  Search,
  SlidersHorizontal,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

const Home = () => {
  const { addToCart, buyNow, products, setProducts, setShowCart } =
    useContext(Auth);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading products:", err);
        // Fallback sample data if API fails
        setProducts([
          {
            id: 1,
            title: "Fjallraven - Foldsack No. 1 Backpack",
            price: 109.95,
            category: "men's clothing",
            description: "Your everyday pack for work and outdoor adventures.",
            image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
            rating: { rate: 3.9, count: 120 },
          },
          {
            id: 2,
            title: "Mens Casual Premium Slim Fit T-Shirts",
            price: 22.3,
            category: "men's clothing",
            description: "Slim-fit style, contrast raglan short sleeve.",
            image:
              "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
            rating: { rate: 4.1, count: 259 },
          },
          {
            id: 3,
            title: "Mens Cotton Jacket",
            price: 55.99,
            category: "men's clothing",
            description: "Great outerwear jackets for Spring/Autumn/Winter.",
            image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
            rating: { rate: 4.7, count: 500 },
          },
          {
            id: 4,
            title: "John Hardy Women's Dragon Bracelet",
            price: 695,
            category: "jewelery",
            description: "From our Legends Collection, inspired by the Naga.",
            image:
              "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
            rating: { rate: 4.6, count: 400 },
          },
        ]);
        setLoading(false);
      });
  }, [setProducts]);

  const categories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  const filteredProducts = products.filter((prod) => {
    const matchesCategory =
      selectedCategory === "all" ||
      prod.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      prod.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 text-white py-16 sm:py-24 px-6 shadow-xl">
        {/* Decorative background glow shapes */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-16 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-blue-200 uppercase">
              <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Next-Gen Shopping Experience</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
              Discover Quality Products at{" "}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
                SkyMart
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Explore our wide collection of fashion, electronics, jewelry, and lifestyle items. Enjoy instant left-side cart drawer previews, seamless checkout, and express delivery.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#products-section"
                className="px-8 py-3.5 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-bold rounded-2xl shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Explore Collection
              </a>
              <button
                onClick={() => setShowCart(true)}
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold rounded-2xl transition-all duration-300 flex items-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Open Cart</span>
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl p-4 rounded-3xl border border-white/20 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
                alt="SkyMart Lifestyle"
                className="rounded-2xl w-full h-80 object-cover shadow-md group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-3 hidden sm:flex">
                <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-sm">100% Genuine Products</div>
                  <div className="text-xs text-slate-500">Verified Quality & Warranty</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Badges */}
      <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <div className="grid sm:grid-cols-3 gap-4 bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
          <div className="flex items-center gap-4 p-2">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800">Free Express Shipping</h4>
              <p className="text-xs text-slate-500">On all orders over $50</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2 border-t sm:border-t-0 sm:border-l border-slate-100">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800">30-Day Easy Returns</h4>
              <p className="text-xs text-slate-500">Hassle-free replacement guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-2 border-t sm:border-t-0 sm:border-l border-slate-100">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800">Secure Payments</h4>
              <p className="text-xs text-slate-500">Encrypted payment protection</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Product Showcase Section */}
      <section id="products-section" className="max-w-7xl mx-auto px-6 pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Featured Catalog
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Explore handpicked items with instant left-slider cart actions
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs animate-pulse space-y-4"
              >
                <div className="h-48 bg-slate-100 rounded-xl" />
                <div className="h-4 bg-slate-100 rounded w-3/4" />
                <div className="h-4 bg-slate-100 rounded w-1/2" />
                <div className="h-10 bg-slate-100 rounded-xl" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto my-8">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No products found</h3>
            <p className="text-sm text-slate-500 mt-2">
              Try adjusting your search query or category filters.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              className="mt-4 px-5 py-2 bg-blue-600 text-white font-semibold text-xs rounded-xl hover:bg-blue-700 transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group hover:-translate-y-1"
              >
                {/* Image Container */}
                <div className="relative p-6 bg-slate-50/80 h-64 flex items-center justify-center overflow-hidden">
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-semibold text-slate-600 border border-slate-200 capitalize shadow-2xs">
                    {product.category}
                  </span>

                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-48 max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Rating Badge */}
                  {product.rating && (
                    <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-amber-600 flex items-center gap-1 border border-amber-100 shadow-2xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{product.rating.rate}</span>
                      <span className="text-slate-400 font-normal">
                        ({product.rating.count})
                      </span>
                    </div>
                  )}
                </div>

                {/* Info Container */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base line-clamp-1 group-hover:text-blue-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed font-normal">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-baseline justify-between mb-4">
                      <span className="text-xs text-slate-400 font-medium">Price</span>
                      <span className="text-2xl font-black text-slate-900">
                        ${product.price?.toFixed(2)}
                      </span>
                    </div>

                    {/* Action Buttons: Add to Cart & Buy Now */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => addToCart(product, true)}
                        className="w-full py-2.5 px-3 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl border border-blue-200/60 transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        <ShoppingCart className="w-3.5 h-3.5 text-blue-600" />
                        <span>Add to Cart</span>
                      </button>

                      <button
                        onClick={() => buyNow(product)}
                        className="w-full py-2.5 px-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        <Zap className="w-3.5 h-3.5 fill-current" />
                        <span>Buy Now</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;