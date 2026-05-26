import React, { useState } from 'react';
import { Currency } from './types';
import { productData } from './data';
import { Header } from './components/Header';
import { ProductSection } from './components/ProductSection';
import { CheckoutSection } from './components/CheckoutSection';
import { FloatingButtons } from './components/FloatingButtons';

export default function App() {
  const [currency, setCurrency] = useState<Currency>('BDT');
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);

  const handleOrderNow = () => {
    setCartCount(cartCount + quantity);
    document.getElementById('checkout-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-200">
      <Header currency={currency} setCurrency={setCurrency} cartCount={cartCount} />
      
      <main className="pb-16 md:pb-0"> {/* padding bottom for mobile sticky button */}
        <ProductSection 
          product={productData} 
          currency={currency} 
          quantity={quantity}
          setQuantity={setQuantity}
          onOrderNow={handleOrderNow}
        />
        
        <CheckoutSection 
          product={productData}
          currency={currency}
          quantity={quantity}
        />
      </main>

      <FloatingButtons />

      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-8 text-center text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-bold text-white mb-2 tracking-wide uppercase">BanglaCart Trusted Delivery</p>
          <p>&copy; {new Date().getFullYear()} BanglaCart. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
