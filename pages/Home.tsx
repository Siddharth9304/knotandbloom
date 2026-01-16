
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { useCart } from '../components/CartContext';

const Home: React.FC = () => {
  const { addToCart } = useCart();
  const featured = PRODUCTS; // Show more products directly on home

  return (
    <div>
      {/* Minimal Hero - Reduced Height */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden border-b border-stone-100">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-80"
            alt="Handmade"
          />
        </div>
        
        <div className="relative text-center px-6">
          <h1 className="text-5xl md:text-7xl font-medium mb-6 tracking-tight text-stone-900">
            Artisan <span className="italic">Crochet</span>
          </h1>
          <Link to="/shop" className="bg-[#2D2424] text-white px-10 py-3.5 rounded-full font-semibold hover:bg-stone-800 transition-all text-sm tracking-widest uppercase">
            Shop Collection
          </Link>
        </div>
      </section>

      {/* Product Grid - 2 cols on mobile, Square images */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12 md:gap-12">
          {featured.map(product => (
            <div key={product.id} className="group">
              <Link to={`/product/${product.id}`}>
                <div className="aspect-square bg-stone-100 rounded-2xl md:rounded-[2rem] overflow-hidden mb-4 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                </div>
              </Link>
              <div className="flex justify-between items-start px-1">
                <div className="flex-1 min-w-0 pr-2">
                  <Link to={`/product/${product.id}`} className="block text-sm md:text-lg serif font-medium text-stone-800 hover:text-[#C08261] transition-colors truncate">
                    {product.name}
                  </Link>
                  <p className="text-xs font-light text-stone-500">${product.price.toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-white border border-stone-100 p-2 md:p-3 rounded-full hover:bg-stone-900 hover:text-white transition-all shadow-sm shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
