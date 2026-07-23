import React from "react";
import { Target, Compass, Award, Heart, CheckCircle, Sparkles } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header Hero Banner */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-slate-900 rounded-3xl p-10 sm:p-14 text-white text-center shadow-xl relative overflow-hidden space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-blue-200">
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Empowering Modern Shoppers</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            About SkyMart
          </h1>

          <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Welcome to <span className="font-bold text-amber-300">SkyMart</span>, your ultimate online retail destination. We combine cutting-edge technology, instant side-cart sliding drawers, and curated global products.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-md space-y-4 hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Our Mission</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              To deliver premium quality products with lightning-fast delivery, effortless shopping logic, and uncompromised customer satisfaction.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-md space-y-4 hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Our Vision</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              To redefine e-commerce accessibility through sleek design systems, real-time cart state management, and reliable customer care.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-md space-y-4 hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Why Choose Us?</h2>
            <ul className="text-slate-600 text-sm space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Verified Quality Products</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Sliding Left Cart Drawer</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Express Free Delivery over $50</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>24/7 Priority Support</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-white rounded-3xl p-8 text-center border border-slate-200/80 shadow-xs space-y-2">
          <h2 className="text-2xl font-black text-slate-800 flex items-center justify-center gap-2">
            <span>Thank You for Choosing SkyMart</span>
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          </h2>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">
            We are committed to delivering the highest quality shopping experience every single day.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;