import React from 'react';
import { ShoppingCart, Phone } from 'lucide-react';
import { Currency } from '../types';

interface HeaderProps {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  cartCount: number;
}

export function Header({ currency, setCurrency, cartCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded bg-orange-500 flex justify-center items-center font-bold text-white shadow-sm">
            BC
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">BanglaCart</h1>
            <p className="text-[10px] text-orange-400 font-medium uppercase tracking-wider -mt-1 hidden sm:block">Trusted E-Commerce</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <a href="tel:+8801700000000" className="hidden lg:flex items-center space-x-2 text-slate-300 hover:text-orange-500 transition-colors">
            <Phone className="w-4 h-4" />
            <span className="text-sm font-medium">+880 17 0000 0000</span>
          </a>

          <div className="flex bg-slate-800 rounded-md p-1 border border-slate-700">
            <button
              onClick={() => setCurrency('BDT')}
              className={`px-3 py-1 text-xs font-semibold rounded ${currency === 'BDT' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              ৳ BDT
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-3 py-1 text-xs font-semibold rounded ${currency === 'USD' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              $ USD
            </button>
          </div>

          <div className="relative text-white flex items-center justify-center bg-slate-800 p-2 rounded-full cursor-pointer hover:bg-slate-700 transition" onClick={() => {
            document.getElementById('checkout-section')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            <ShoppingCart className="w-5 h-5 text-orange-400" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
