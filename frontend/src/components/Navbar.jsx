import React from 'react';
import { ShoppingBag, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../logo.jpeg';

export default function Navbar({ cartCount, onCartClick, onAdminClick, activeTab, setActiveTab }) {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-luxury-champagne/10 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="" className="flex items-center gap-3 font-serif text-2xl tracking-[0.2em] font-semibold text-luxury-charcoal hover:opacity-80 transition-opacity">
          <img src={logo} alt="PureLux logo" className="h-10 w-10 rounded-full object-cover border border-luxury-champagne/20 shadow-sm" />
          <span>
            PURE<span className="text-luxury-gold">LEX</span>
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 font-sans text-sm tracking-widest uppercase text-luxury-stone font-medium">
          <a href="#collection" className="hover:text-luxury-gold transition-colors duration-300">
            Collection
          </a>
          <a href="#story" className="hover:text-luxury-gold transition-colors duration-300">
            Our Craft
          </a>
          <a href="#contact" className="hover:text-luxury-gold transition-colors duration-300">
            Inquiries
          </a>
          <button 
            onClick={onAdminClick}
            className="flex items-center space-x-1 hover:text-luxury-gold transition-colors duration-300 text-xs border border-luxury-champagne/30 px-3 py-1.5 rounded-full"
          >
            <ShieldAlert size={14} />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Action Buttons (Cart & Mobile Admin) */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={onAdminClick}
            className="md:hidden flex items-center p-2 text-luxury-stone hover:text-luxury-gold transition-colors"
            title="Admin Portal"
          >
            <ShieldAlert size={20} />
          </button>
          
          <button 
            onClick={onCartClick}
            className="relative flex items-center p-2 text-luxury-stone hover:text-luxury-gold transition-colors duration-300"
          >
            <ShoppingBag size={22} className="stroke-[1.5]" />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-luxury-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center font-sans shadow-md"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
