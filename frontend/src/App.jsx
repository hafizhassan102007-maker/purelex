import React, { useState, useEffect } from 'react';
import { apiFetch } from './api';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import ProductGrid from './components/ProductGrid';
import ProductDetails from './components/ProductDetails';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import ContactForm from './components/ContactForm';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [products, setProducts] = useState([]);
  
  // Cart state persisted to localStorage
  const [cart, setCart] = useState(() => {
    const localCart = localStorage.getItem('purelux_cart');
    return localCart ? JSON.parse(localCart) : [];
  });

  // UI state
  const [activeProduct, setActiveProduct] = useState(null);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Sync cart with localStorage
  useEffect(() => {
    localStorage.setItem('purelux_cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch catalog on boot
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await apiFetch('/api/products');
      const data = await response.json();
      if (response.ok) {
        setProducts(data);
      }
    } catch (err) {
      console.error('Failed to load products from server:', err);
    }
  };

  // Add items to cart drawer
  const handleAddToCart = (product) => {
    const productId = product._id || product.id;
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => (item._id || item.id) === productId);
      if (existingItem) {
        return prevCart.map((item) =>
          (item._id || item.id) === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  // Update item quantity in cart
  const handleUpdateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => ((item._id || item.id) === id ? { ...item, quantity } : item))
    );
  };

  // Remove item from cart
  const handleRemoveItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => (item._id || item.id) !== id));
  };

  // Direct checkout (Buy Now)
  const handleBuyNow = (product) => {
    setCheckoutItems([{ ...product, quantity: 1 }]);
    setIsCheckoutOpen(true);
  };

  // Cart drawer checkout
  const handleCartCheckout = () => {
    setCheckoutItems(cart);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Clear cart upon successful order placement
  const handleOrderSuccess = () => {
    // If the checkout items match the cart, clear the cart.
    const isCartPurchase = checkoutItems.length === cart.length && 
      checkoutItems.every((item, index) => (item._id || item.id) === (cart[index]._id || cart[index].id));
    
    if (isCartPurchase) {
      setCart([]);
    }
  };

  // Admin panel catalog callbacks
  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => (p._id || p.id) !== id));
  };

  return (
    <div className="min-h-screen bg-luxury-ivory text-luxury-charcoal selection:bg-luxury-gold selection:text-white antialiased font-sans">
      {isAdminOpen ? (
        /* Render Admin Panel */
        <AdminPanel 
          onClose={() => setIsAdminOpen(false)}
          products={products}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      ) : (
        /* Render Client Shop */
        <>
          <Navbar 
            cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
            onCartClick={() => setIsCartOpen(true)}
            onAdminClick={() => setIsAdminOpen(true)}
          />
          
          <Hero />
          
          <StorySection />
          
          <ProductGrid 
            products={products}
            onSelectProduct={setActiveProduct}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
          
          <ContactForm />

          {/* Footer */}
          <footer className="bg-luxury-charcoal text-luxury-taupe/60 py-16 px-6 text-center border-t border-luxury-champagne/10">
            <div className="max-w-7xl mx-auto space-y-6">
              <span className="font-serif text-lg tracking-[0.2em] font-semibold text-white block">
                PURE<span className="text-luxury-gold">LEX</span>
              </span>
              <p className="text-xs font-sans font-light max-w-sm mx-auto leading-relaxed">
                Handcrafted organic luxury for body, mind, and planet. Small batches cured with pure essential oils in France.
              </p>
              <div className="flex justify-center space-x-6 text-[11px] font-sans uppercase tracking-widest pt-4 text-luxury-stone">
                <a href="#collection" className="hover:text-white transition-colors">Collection</a>
                <a href="#story" className="hover:text-white transition-colors">Philosophy</a>
                <a href="#contact" className="hover:text-white transition-colors">Support</a>
                <button onClick={() => setIsAdminOpen(true)} className="hover:text-white transition-colors">Dashboard</button>
              </div>
              <p className="text-[10px] font-sans font-light pt-8 border-t border-white/5">
                © {new Date().getFullYear()} PureLux Inc. All rights reserved. Built with organic precision.
              </p>
            </div>
          </footer>

          {/* Popups & Drawer Sheets */}
          <ProductDetails 
            product={activeProduct}
            onClose={() => setActiveProduct(null)}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />

          <CartDrawer 
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCartCheckout}
          />

          <CheckoutModal 
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            checkoutItems={checkoutItems}
            onOrderSuccess={handleOrderSuccess}
          />
        </>
      )}
    </div>
  );
}
