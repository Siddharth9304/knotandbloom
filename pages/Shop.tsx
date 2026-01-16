
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { useCart } from '../components/CartContext';

const Shop: React.FC = () => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Apparel', 'Accessories', 'Home', 'Toys'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      {/* Filter Tabs - Horizontally scrollable on mobile */}
      <div className="mb-10 -mx-4 px-4 md:mx-0 md:px-0">
        <div className="flex flex-nowrap md:flex-wrap md:justify-center gap-2 overflow-x-auto md:overflow-x-visible no-scrollbar pb-4 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-[9px] font-bold tracking-widest uppercase transition-all whitespace-nowrap shrink-0 ${
                activeCategory === cat 
                  ? 'bg-[#2D2424] text-white' 
                  : 'text-stone-400 hover:text-stone-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid - 2 cols on mobile, Square images */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-12 gap-y-10 md:gap-y-16">
        {filteredProducts.map(product => (
          <div key={product.id} className="group">
            <Link to={`/product/${product.id}`}>
              <div className="aspect-square bg-stone-100 rounded-2xl overflow-hidden mb-4 relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
              </div>
            </Link>
            <div className="flex justify-between items-start px-1">
              <div className="space-y-1 flex-1 min-w-0 pr-2">
                <Link to={`/product/${product.id}`} className="block text-sm md:text-xl serif font-medium text-stone-800 hover:text-[#C08261] transition-colors truncate">
                  {product.name}
                </Link>
                <p className="text-xs font-light text-stone-500">${product.price.toFixed(2)}</p>
              </div>
              {/* <button 
                onClick={() => addToCart(product)}
                className="bg-white text-stone-800 border border-stone-100 p-2 md:p-3 rounded-full hover:bg-stone-900 hover:text-white transition-all shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </button> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
