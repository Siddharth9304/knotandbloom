
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../components/CartContext';

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="text-6xl mb-8">🧺</div>
        <h1 className="text-3xl font-bold mb-4">Your basket is empty</h1>
        <p className="text-stone-500 mb-8">Seems like you haven't found any handmade treasures yet.</p>
        <Link to="/shop" className="bg-[#2D2424] text-white px-8 py-3 rounded-full font-medium inline-block hover:scale-105 transition-transform">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-12">Shopping Basket</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart List */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map(item => (
            <div key={item.id} className="flex gap-6 pb-8 border-b border-stone-100">
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-stone-100 rounded-2xl overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                    <p className="text-sm text-stone-400">{item.category}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-stone-300 hover:text-red-400 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center gap-4 bg-stone-100 px-3 py-1 rounded-full">
                    <button onClick={() => updateQuantity(item.id, -1)} className="text-stone-500 hover:text-stone-800">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="text-stone-500 hover:text-stone-800">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <p className="font-bold text-stone-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-stone-50 rounded-3xl p-8 sticky top-24 border border-stone-200 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <div className="pt-4 border-t border-stone-200 flex justify-between items-center">
                <span className="font-bold">Total</span>
                <span className="text-2xl font-bold text-[#2D2424]">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <button 
              className="w-full bg-[#94A684] text-white py-4 rounded-xl font-bold hover:bg-[#7D8F6D] transition-colors shadow-lg mb-4"
              onClick={() => alert('Demo Checkout: This would go to a payment processor like Stripe.')}
            >
              Checkout Now
            </button>
            <p className="text-[10px] text-stone-400 text-center uppercase tracking-widest">
              Secure payments powered by Knot & Bloom
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
