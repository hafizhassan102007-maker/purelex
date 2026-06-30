import React from 'react';
import { X, Check, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductDetails({ product, onClose, onAddToCart, onBuyNow }) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
        
        {/* Backdrop overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-luxury-charcoal/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="relative bg-white w-full max-w-4xl shadow-2xl z-10 flex flex-col md:flex-row rounded-sm overflow-hidden max-h-[95vh]"
        >
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-2 sm:top-4 right-2 sm:right-4 p-2 bg-white/95 rounded-full border border-luxury-champagne/20 text-luxury-charcoal hover:text-luxury-gold hover:scale-105 transition-all z-20 shadow-md"
          >
            <X size={18} />
          </button>

          {/* Left Column: Image view */}
          <div className="w-full md:w-1/2 h-48 md:h-auto md:aspect-auto bg-luxury-alabaster relative flex-shrink-0">
            <img 
              src={product.imageUrl} 
              alt={product.title} 
              className="w-full h-full object-cover"
            />
            {/* Weight badge */}
            <span className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 bg-luxury-charcoal text-white text-[10px] tracking-widest uppercase font-semibold px-3 py-1.5 rounded-sm">
              {product.weight || '120g'}
            </span>
          </div>

          {/* Right Column: Detailed info */}
          <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Brand and category */}
              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-semibold mb-2 block font-sans">
                PureLux Artisanal
              </span>
              
              {/* Product Title */}
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-luxury-charcoal mb-3">
                {product.title}
              </h2>
              
              {/* Price */}
              <div className="font-sans text-2xl font-semibold text-luxury-gold mb-6">
                Rs{product.price}
              </div>

              {/* Full Description */}
              <p className="font-sans text-sm text-luxury-stone font-light leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Ingredients List */}
              {product.ingredients && product.ingredients.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-serif text-xs uppercase tracking-widest font-semibold text-luxury-charcoal mb-3">
                    Organic Ingredients
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing, idx) => (
                      <span 
                        key={idx}
                        className="text-[11px] font-sans text-luxury-stone bg-luxury-ivory border border-luxury-champagne/30 px-2.5 py-1 rounded-full font-light"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Benefits List */}
              {product.benefits && product.benefits.length > 0 && (
                <div className="mb-8">
                  <h4 className="font-serif text-xs uppercase tracking-widest font-semibold text-luxury-charcoal mb-3">
                    Skin Benefits
                  </h4>
                  <ul className="space-y-2.5">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start text-xs font-sans text-luxury-stone font-light">
                        <Check size={14} className="text-luxury-gold mr-2.5 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-luxury-champagne/10">
              <button 
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="py-3.5 px-4 border border-luxury-charcoal text-luxury-charcoal text-xs uppercase tracking-widest font-semibold hover:bg-luxury-charcoal hover:text-white transition-all rounded-sm flex items-center justify-center space-x-2"
              >
                <ShoppingBag size={14} />
                <span>Add to Cart</span>
              </button>
              <button 
                onClick={() => {
                  onBuyNow(product);
                  onClose();
                }}
                className="py-3.5 px-4 bg-luxury-gold text-white text-xs uppercase tracking-widest font-semibold hover:bg-luxury-charcoal transition-all rounded-sm flex items-center justify-center space-x-2"
              >
                <span>Buy Now</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
