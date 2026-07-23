import React from 'react';
import Navbar from '../Components/Navbar';
import CartSlider from '../Components/CartSlider';
import { Outlet } from 'react-router';

const Mainlayouts = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased font-sans">
      <Navbar />
      <CartSlider />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default Mainlayouts;

