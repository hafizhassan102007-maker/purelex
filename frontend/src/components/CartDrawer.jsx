import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-luxury-charcoal/50 backdrop-blur-xs"
          />

          {/* Drawer container */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
              className="w-screen max-w-md bg-white flex flex-col justify-between shadow-2xl"
            >
              
              {/* Header */}
              <div className="p-6 border-b border-luxury-champagne/15 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <ShoppingBag size={20} className="text-luxury-charcoal" />
                  <h2 className="font-serif text-lg font-bold text-luxury-charcoal">Your Shopping Bag</h2>
                  <span className="text-xs text-luxury-stone font-light">({cartItems.length} items)</span>
                </div>
                <button 
                  onClick={onClose}
                  className="p-1 hover:text-luxury-gold transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <ShoppingBag size={48} className="text-luxury-champagne stroke-[1]" />
                    <p className="font-serif text-lg text-luxury-charcoal font-semibold">Your bag is empty</p>
                    <p className="font-sans text-xs text-luxury-stone font-light max-w-xs">
                      Fill it with our premium handcrafted soap collection to treat your skin.
                    </p>
                    <button 
                      onClick={onClose}
                      className="px-6 py-2.5 bg-luxury-charcoal text-white text-xs uppercase tracking-widest font-semibold hover:bg-luxury-gold transition-colors"
                    >
                      Shop Collection
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div 
                      key={item._id || item.id}
                      className="flex items-center space-x-4 border-b border-luxury-champagne/5 pb-6 last:border-0"
                    >
                      {/* Image */}
                      <div className="w-16 h-16 bg-luxury-alabaster rounded-sm overflow-hidden flex-shrink-0">
                        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                      </div>

                      {/* Info & Quantity controls */}
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-1.5">
                          <h4 className="font-serif text-sm font-bold text-luxury-charcoal leading-tight">
                            {item.title}
                          </h4>
                          <span className="font-sans text-sm font-semibold text-luxury-gold ml-2">
                            Rs{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          {/* Counter */}
                          <div className="flex items-center border border-luxury-champagne/40 rounded-sm">
                            <button 
                              onClick={() => onUpdateQuantity(item._id || item.id, item.quantity - 1)}
                              className="px-2 py-1 text-luxury-stone hover:text-luxury-gold"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-xs font-sans text-luxury-charcoal">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item._id || item.id, item.quantity + 1)}
                              className="px-2 py-1 text-luxury-stone hover:text-luxury-gold"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Delete */}
                          <button 
                            onClick={() => onRemoveItem(item._id || item.id)}
                            className="text-luxury-stone hover:text-red-500 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Summary & Checkout */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-luxury-champagne/15 bg-luxury-ivory">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-serif text-sm uppercase tracking-widest text-luxury-stone">Subtotal</span>
                    <span className="font-sans text-xl font-bold text-luxury-charcoal">Rs{subtotal.toFixed(2)}</span>
                  </div>
                  
                  <p className="text-[11px] font-sans text-luxury-stone font-light mb-6">
                    * Standard shipping and packaging are calculated at checkout.
                  </p>

                  <button 
                    onClick={onCheckout}
                    className="w-full py-4 bg-luxury-charcoal hover:bg-luxury-gold text-white text-xs uppercase tracking-widest font-semibold transition-all rounded-sm flex items-center justify-center space-x-2"
                  >
                    <span>Checkout Now</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
