
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import { CartProvider } from './components/CartContext';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Shop />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={
              <div className="max-w-xl mx-auto px-6 py-24 text-center">
                <h1 className="text-4xl font-medium serif mb-8">The Studio</h1>
                <p className="text-stone-500 leading-relaxed text-lg font-light italic mb-12">
                  "Knot & Bloom is a study in patience. We create limited, hand-crocheted pieces using 100% natural fibers for a sustainable and meaningful lifestyle."
                </p>
                <div className="aspect-square bg-stone-100 rounded-3xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1611095773760-41c50ffd2635?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale opacity-70" alt="Studio" />
                </div>
              </div>
            } />
          </Routes>
        </Layout>
        <AIChat />
      </Router>
    </CartProvider>
  );
};

export default App;
