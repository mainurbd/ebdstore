import React, { useState } from 'react';
import { ProductInfo, Currency } from '../types';
import { CreditCard, Truck, Wallet, CheckCircle2 } from 'lucide-react';

interface CheckoutSectionProps {
  product: ProductInfo;
  currency: Currency;
  quantity: number;
}

type DeliveryArea = 'inside' | 'outside';

export function CheckoutSection({ product, currency, quantity }: CheckoutSectionProps) {
  const [deliveryArea, setDeliveryArea] = useState<DeliveryArea>('inside');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const priceMultiplier = currency === 'USD' ? 0.009 : 1;
  const currencySymbol = currency === 'USD' ? '$' : '৳';
  
  const subtotal = product.salePrice * priceMultiplier * quantity;
  
  // Delivery logic
  const deliveryInside = 60 * priceMultiplier;
  const deliveryOutside = 120 * priceMultiplier;
  const deliveryCharge = deliveryArea === 'inside' ? deliveryInside : deliveryOutside;
  
  const grandTotal = subtotal + deliveryCharge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div id="checkout-section" className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Order Placed Successfully!</h2>
            <p className="text-lg text-slate-600 mb-8">Thank you for your purchase. We will contact you shortly to confirm delivery details.</p>
            <button onClick={() => setIsSuccess(false)} className="text-orange-600 font-bold hover:underline">Place another order</button>
        </div>
      </div>
    );
  }

  return (
    <div id="checkout-section" className="bg-slate-100 py-12 md:py-20 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Complete Your Order</h2>
            <p className="text-slate-600 text-lg">Please fill out the form below to finalize your purchase. Cash on delivery is available.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <Truck className="w-5 h-5 mr-3 text-orange-500" />
                Shipping Information
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Rahim Uddin"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-shadow bg-slate-50 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number *</label>
                <input 
                  type="tel" 
                  required
                  placeholder="e.g. 017XXXXXXXX"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-shadow bg-slate-50 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Delivery Address *</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="e.g. House 12, Road 5, Block C, Banani, Dhaka"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-shadow bg-slate-50 focus:bg-white resize-none"
                ></textarea>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <label className="block text-sm font-semibold text-slate-700 mb-4">Delivery Area *</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all ${deliveryArea === 'inside' ? 'border-orange-500 bg-orange-50/50' : 'border-slate-200 hover:border-orange-300'}`}>
                    <input 
                      type="radio" 
                      name="delivery" 
                      value="inside"
                      checked={deliveryArea === 'inside'}
                      onChange={() => setDeliveryArea('inside')}
                      className="mt-1 text-orange-600 focus:ring-orange-500 cursor-pointer"
                    />
                    <div className="ml-3">
                        <span className="block text-sm font-bold text-slate-900">Inside Dhaka</span>
                        <span className="block text-xs text-slate-500 mt-1">{currencySymbol}{deliveryInside.toFixed(currency === 'USD' ? 2 : 0)} Delivery Charge</span>
                    </div>
                  </label>
                  <label className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all ${deliveryArea === 'outside' ? 'border-orange-500 bg-orange-50/50' : 'border-slate-200 hover:border-orange-300'}`}>
                    <input 
                      type="radio" 
                      name="delivery" 
                      value="outside"
                      checked={deliveryArea === 'outside'}
                      onChange={() => setDeliveryArea('outside')}
                      className="mt-1 text-orange-600 focus:ring-orange-500 cursor-pointer"
                    />
                    <div className="ml-3">
                        <span className="block text-sm font-bold text-slate-900">Outside Dhaka</span>
                        <span className="block text-xs text-slate-500 mt-1">{currencySymbol}{deliveryOutside.toFixed(currency === 'USD' ? 2 : 0)} Delivery Charge</span>
                    </div>
                  </label>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg py-5 px-8 rounded-xl shadow-lg mt-8 transform hover:-translate-y-0.5 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  `Confirm Order - ${currencySymbol}${grandTotal.toFixed(currency === 'USD' ? 2 : 0)}`
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 sticky top-24">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center border-b border-slate-100 pb-4">
                  <Wallet className="w-5 h-5 mr-3 text-orange-500" />
                  Order Summary
              </h3>

              <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-slate-200 flex-shrink-0">
                      <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="ml-4 flex-1">
                      <h4 className="text-sm font-bold text-slate-900 line-clamp-2">{product.title}</h4>
                      <p className="text-sm text-slate-500 mt-1">Qty: {quantity}</p>
                  </div>
                  <div className="ml-4 font-bold text-slate-900">
                     {currencySymbol}{(product.salePrice * priceMultiplier).toFixed(currency === 'USD' ? 2 : 0)}
                  </div>
              </div>
              
              <div className="space-y-3 text-sm text-slate-600 mb-6 pt-4 border-t border-slate-100 font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">{currencySymbol}{subtotal.toFixed(currency === 'USD' ? 2 : 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Cost</span>
                  <span className="font-bold text-slate-900">{currencySymbol}{deliveryCharge.toFixed(currency === 'USD' ? 2 : 0)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center py-4 border-t-2 border-dashed border-slate-200 mb-8">
                <span className="text-lg font-bold text-slate-900 uppercase">Grand Total</span>
                <span className="text-2xl font-black text-orange-600 tracking-tight">
                  {currencySymbol}{grandTotal.toFixed(currency === 'USD' ? 2 : 0)}
                </span>
              </div>

              <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Accepted Payment Methods</h4>
                  <div className="flex flex-wrap gap-2">
                      {/* Simple badges for payment methods as requested */}
                      <span className="px-3 py-1.5 bg-pink-50 text-pink-700 text-xs font-bold rounded border border-pink-200">bKash</span>
                      <span className="px-3 py-1.5 bg-orange-50 text-orange-700 text-xs font-bold rounded border border-orange-200">Nagad</span>
                      <span className="px-3 py-1.5 bg-purple-50 text-purple-700 text-xs font-bold rounded border border-purple-200">Rocket</span>
                      <span className="px-3 py-1.5 bg-slate-50 text-slate-700 text-xs font-bold rounded border border-slate-200 flex items-center"><CreditCard className="w-3 h-3 mr-1"/> Visa/Master</span>
                      <span className="px-3 py-1.5 bg-green-50 text-green-700 text-xs font-bold rounded border border-green-200">Cash on Delivery</span>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
