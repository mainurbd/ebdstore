import React, { useState } from 'react';
import { Check, ShieldCheck, Truck, RotateCcw, ChevronRight, Minus, Plus } from 'lucide-react';
import { ProductInfo, Currency } from '../types';

interface ProductSectionProps {
  product: ProductInfo;
  currency: Currency;
  quantity: number;
  setQuantity: (q: number) => void;
  onOrderNow: () => void;
}

export function ProductSection({ product, currency, quantity, setQuantity, onOrderNow }: ProductSectionProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const priceMultiplier = currency === 'USD' ? 0.009 : 1;
  const currencySymbol = currency === 'USD' ? '$' : '৳';
  
  const salePrice = (product.salePrice * priceMultiplier).toFixed(currency === 'USD' ? 2 : 0);
  const regularPrice = (product.regularPrice * priceMultiplier).toFixed(currency === 'USD' ? 2 : 0);
  const discountPercent = Math.round(((product.regularPrice - product.salePrice) / product.regularPrice) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative group">
            <img 
              src={product.images[activeImageIndex]} 
              alt={product.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {product.inStock && (
              <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                In Stock
              </div>
            )}
            <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              Save {discountPercent}%
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImageIndex === idx ? 'border-orange-500 shadow-md ring-2 ring-orange-500/20' : 'border-slate-200 hover:border-orange-300'}`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col justify-start">
          <div className="flex items-center space-x-2 text-sm text-slate-500 mb-2 font-medium">
            <span>{product.brand}</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-orange-500">{product.category}</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4">
            {product.title}
          </h1>

          <div className="flex items-end space-x-4 mb-6 pb-6 border-b border-slate-200">
            <span className="text-4xl sm:text-5xl font-extrabold text-orange-600 tracking-tight">
              {currencySymbol}{salePrice}
            </span>
            <span className="text-xl sm:text-2xl text-slate-400 line-through font-medium mb-1 relative after:content-[''] after:absolute after:top-1/2 after:left-0 after:w-full after:h-0.5 after:bg-slate-400 after:-rotate-12">
              {currencySymbol}{regularPrice}
            </span>
          </div>

          <p className="text-slate-600 mb-8 leading-relaxed text-lg">
            {product.description}
          </p>

          <ul className="space-y-3 mb-8">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center mt-0.5 mr-3">
                  <Check className="w-4 h-4 text-orange-600" />
                </div>
                <span className="text-slate-700 font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="bg-slate-50 rounded-xl p-6 mb-8 border border-slate-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Quantity</label>
                <div className="flex items-center bg-white border border-slate-300 rounded-lg shadow-sm">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-slate-500 hover:text-orange-600 hover:bg-slate-50 rounded-l-lg transition"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-16 text-center font-bold text-slate-900 text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-slate-500 hover:text-orange-600 hover:bg-slate-50 rounded-r-lg transition"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 w-full flex gap-3">
                 <button 
                   onClick={onOrderNow}
                   className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg py-4 px-8 rounded-xl shadow-lg shadow-orange-500/30 transform hover:-translate-y-1 transition-all active:scale-95"
                 >
                   Buy Now
                 </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-t border-slate-200">
            <div className="flex items-center space-x-3 text-slate-600">
              <Truck className="w-8 h-8 text-slate-400" />
              <div className="text-sm">
                <p className="font-bold text-slate-900">Fast Delivery</p>
                <p>2-5 Days (BD)</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-slate-600">
              <ShieldCheck className="w-8 h-8 text-slate-400" />
              <div className="text-sm">
                <p className="font-bold text-slate-900">Secure Payment</p>
                <p>COD Available</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-slate-600">
              <RotateCcw className="w-8 h-8 text-slate-400" />
              <div className="text-sm">
                <p className="font-bold text-slate-900">Easy Returns</p>
                <p>7 Days Policy</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
