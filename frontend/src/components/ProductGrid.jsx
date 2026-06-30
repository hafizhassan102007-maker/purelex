import React from 'react';
import { Plus, Eye, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductGrid({ products, onSelectProduct, onAddToCart, onBuyNow }) {
  if (products.length === 0) {
    return (
      <section id="collection" className="w-full py-24 px-6 bg-luxury-ivory text-center">
        <div className="max-w-xl mx-auto">
          <p className="text-luxury-stone font-sans font-light">Loading our artisanal soap collection...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="collection" className="w-full py-24 px-6 bg-luxury-ivory">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-semibold mb-3 block font-sans">
            Our Collection
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-luxury-charcoal mb-4">
            Artisan Soap Bars
          </h2>
          <p className="font-sans text-sm text-luxury-stone font-light">
            Indulge in botanical skincare. Select a bar to view detailed ingredients and benefits.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <motion.div 
              key={product._id || product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-luxury-champagne/10 flex flex-col group relative rounded-sm overflow-hidden hover:shadow-xl transition-all duration-500"
            >
              
              {/* Product Image Panel */}
              <div className="relative aspect-square overflow-hidden bg-luxury-alabaster">
                <img 
                  src={product.imageUrl} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Weight Tag */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-luxury-champagne/20 text-luxury-charcoal text-[10px] tracking-widest uppercase font-semibold px-2.5 py-1 rounded-sm">
                  {product.weight || '120g'}
                </span>

                {/* Quick Action Overlay (appears on hover) */}
                <div className="absolute inset-0 bg-luxury-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                  <button 
                    onClick={() => onSelectProduct(product)}
                    className="p-3 bg-white hover:bg-luxury-gold text-luxury-charcoal hover:text-white rounded-full shadow-lg transition-colors duration-300"
                    title="View Details"
                  >
                    <Eye size={18} />
                  </button>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="p-3 bg-white hover:bg-luxury-gold text-luxury-charcoal hover:text-white rounded-full shadow-lg transition-colors duration-300"
                    title="Add to Cart"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              {/* Product Info Panel */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-2">
                  <h3 
                    onClick={() => onSelectProduct(product)}
                    className="font-serif text-lg font-bold text-luxury-charcoal cursor-pointer hover:text-luxury-gold transition-colors"
                  >
                    {product.title}
                  </h3>
                  <span className="font-sans text-lg font-semibold text-luxury-gold">
                    Rs{product.price}
                  </span>
                </div>
                
                <p className="font-sans text-xs text-luxury-stone font-light leading-relaxed mb-6 flex-grow line-clamp-2">
                  {product.description}
                </p>

                {/* Main Action Buttons */}
                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <button 
                    onClick={() => onSelectProduct(product)}
                    className="py-2.5 px-4 border border-luxury-champagne/40 text-luxury-charcoal text-xs uppercase tracking-widest font-semibold hover:border-luxury-charcoal transition-colors rounded-sm"
                  >
                    Details
                  </button>
                  <button 
                    onClick={() => onBuyNow(product)}
                    className="py-2.5 px-4 bg-luxury-gold text-white text-xs uppercase tracking-widest font-semibold hover:bg-luxury-charcoal transition-colors rounded-sm flex items-center justify-center space-x-1.5"
                  >
                    <ShoppingCart size={12} />
                    <span>Buy Now</span>
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
