
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { totalItems } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7]">
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold serif text-[#2D2424] tracking-tight">
            Hooked <span className="text-[#94A684]">Bloom</span> 
          </Link>
          
          <nav className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
            <Link to="/shop" className="hover:text-[#2D2424] transition-colors">Shop</Link>
            <Link to="/about" className="hover:text-[#2D2424] transition-colors">About</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative p-2 text-[#2D2424]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 bg-[#C08261] text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="py-12 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Link to="/" className="text-xl font-bold serif text-[#2D2424] mb-4 block">
            Hooked <span className="text-[#94A684]">Bloom</span> 
          </Link>
          <div className="flex justify-center gap-8 text-[9px] font-bold text-stone-400 uppercase tracking-widest mb-6">
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <a href="#">Contact</a>
          </div>
          <p className="text-[9px] text-stone-300 font-bold uppercase tracking-[0.2em]">
            © 2024 Handmade with care.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
