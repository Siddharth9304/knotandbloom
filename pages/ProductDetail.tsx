
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { useCart } from '../components/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="text-4xl font-medium serif mb-6">Product Not Found</h1>
        <Link to="/shop" className="text-[#C08261] font-bold text-xs uppercase tracking-widest hover:text-[#A06241]">Back to Shop</Link>
      </div>
    );
  }

  const related = PRODUCTS.filter(p => p.id !== id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24 mb-24 md:mb-32 items-center">
        {/* Gallery - Square aspect ratio */}
        <div className="rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-stone-100 aspect-square border border-stone-200/50 shadow-xl relative">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem] md:rounded-[3rem]"></div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <nav className="flex items-center text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em] gap-3 mb-6 md:mb-8">
            <Link to="/shop" className="hover:text-[#C08261] transition-colors">Shop</Link>
            <span className="text-stone-200">/</span>
            <span className="text-stone-800">{product.category}</span>
          </nav>
          
          <h1 className="text-4xl md:text-7xl font-medium mb-4 md:mb-6 leading-tight">{product.name}</h1>
          <p className="text-2xl md:text-3xl font-light text-stone-900 mb-8 md:mb-10 tracking-tight">${product.price.toFixed(2)}</p>
          
          <div className="border-t border-stone-200 pt-8 md:pt-10 space-y-8 md:space-y-10">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C08261] mb-4">Description</h3>
              <p className="text-stone-600 leading-[1.8] font-light text-base md:text-lg">
                {product.description}
              </p>
            </div>

            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C08261] mb-4">Available Colors</h3>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map(color => (
                  <span key={color} className="px-4 md:px-5 py-2 border border-stone-200 rounded-full text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-stone-500 bg-white hover:border-stone-800 hover:text-stone-800 transition-colors cursor-default">
                    {color}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 md:pt-6">
              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-[#2D2424] text-white py-4 md:py-5 rounded-2xl font-bold text-xs md:text-sm uppercase tracking-[0.2em] hover:bg-stone-800 transition-all shadow-2xl hover:shadow-black/20 active:scale-[0.98]"
              >
                Add to Cart
              </button>
              <div className="flex justify-center gap-4 md:gap-6 mt-6">
                <span className="flex items-center gap-2 text-[8px] md:text-[10px] text-stone-400 font-bold uppercase tracking-widest text-center">
                  <svg className="w-3 h-3 md:w-4 md:h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" /></svg>
                  Natural Fibers
                </span>
                <span className="flex items-center gap-2 text-[8px] md:text-[10px] text-stone-400 font-bold uppercase tracking-widest text-center">
                  <svg className="w-3 h-3 md:w-4 md:h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" /></svg>
                  Ethically Made
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products - Square images */}
      <section className="border-t border-stone-100 pt-20 md:pt-32">
        <h2 className="text-3xl md:text-4xl font-medium mb-12 md:mb-16 text-center">You May Also Like</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 md:gap-10">
          {related.map(item => (
            <div key={item.id} className="group">
              <Link to={`/product/${item.id}`}>
                <div className="aspect-square bg-stone-100 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden mb-4 md:mb-6 relative shadow-sm">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="text-lg md:text-xl serif font-medium hover:text-[#C08261] transition-colors mb-1 truncate px-1">{item.name}</h3>
                <p className="text-xs md:text-sm font-light text-stone-500 px-1">${item.price.toFixed(2)}</p>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
