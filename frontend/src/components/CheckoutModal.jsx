import React, { useState } from 'react';
import { apiFetch } from '../api';
import { X, CheckCircle, CreditCard, ChevronRight, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckoutModal({ isOpen, onClose, checkoutItems, onOrderSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [error, setError] = useState('');

  const totalAmount = checkoutItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in all required fields (Name, Email, Phone).');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const orderPayload = {
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        items: checkoutItems.map(item => ({
          productId: item._id || item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          imageUrl: item.imageUrl
        })),
        totalAmount
      };

      const response = await apiFetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await response.json();
      if (response.ok) {
        setPlacedOrder(data);
        setSuccess(true);
        onOrderSuccess(); // clear cart or trigger parent update
      } else {
        setError(data.message || 'Error processing your checkout order.');
      }
    } catch (err) {
      setError('Could not connect to the checkout server. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-luxury-charcoal/60 backdrop-blur-sm"
        />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative bg-white w-full max-w-lg shadow-2xl z-10 rounded-sm overflow-hidden"
        >
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-luxury-stone hover:text-luxury-gold hover:scale-105 transition-all z-20"
          >
            <X size={20} />
          </button>

          {!success ? (
            loading ? (
              /* Processing state */
              <div className="p-12 text-center flex flex-col items-center justify-center min-h-96">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="mb-6"
                >
                  <Loader className="text-luxury-gold" size={48} />
                </motion.div>
                <h2 className="font-serif text-2xl font-bold text-luxury-charcoal mb-2">Processing Order</h2>
                <p className="font-sans text-sm text-luxury-stone font-light">
                  Please wait while we confirm your order...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8">
                <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-semibold mb-2 block font-sans">
                  PureLux Skincare
                </span>
                <h2 className="font-serif text-2xl font-bold text-luxury-charcoal mb-6">Complete Purchase</h2>

              {/* Order Summary banner */}
              <div className="bg-luxury-ivory border border-luxury-champagne/20 p-4 mb-6 rounded-sm">
                <span className="text-[10px] font-sans text-luxury-stone uppercase tracking-widest font-semibold block mb-2">
                  Order Summary
                </span>
                <div className="max-h-24 overflow-y-auto mb-2 space-y-1">
                  {checkoutItems.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-xs font-sans text-luxury-stone font-light">
                      <span>{item.title} (x{item.quantity})</span>
                      <span>Rs{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between border-t border-luxury-champagne/20 pt-2 font-sans font-bold text-luxury-charcoal text-sm">
                  <span>Total Amount</span>
                  <span className="text-luxury-gold">Rs{totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Input Fields */}
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-[11px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Your Full Name *
                  </label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="E.g., Florence Nightingale"
                    className="w-full px-4 py-3 border border-luxury-champagne/40 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="E.g., florence@purelux.com"
                    className="w-full px-4 py-3 border border-luxury-champagne/40 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Phone Number *
                  </label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="E.g., +1 (555) 0199-234"
                    className="w-full px-4 py-3 border border-luxury-champagne/40 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Shipping Address (Optional)
                  </label>
                  <textarea 
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="2"
                    placeholder="E.g., 10 Downing Street, London"
                    className="w-full px-4 py-3 border border-luxury-champagne/40 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm resize-none"
                  />
                </div>
              </div>

              {error && (
                <div className="text-red-500 text-xs font-sans mb-4">
                  {error}
                </div>
              )}

              {/* Payment Gateway Disclaimer & Submit */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[10px] text-luxury-stone font-sans bg-luxury-alabaster p-3 border border-dashed border-luxury-champagne/30 rounded-sm">
                  <CreditCard size={14} className="flex-shrink-0 text-luxury-gold" />
                  <span>Sandbox environment: Payment gateway placeholder active. No actual transaction takes place.</span>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-luxury-charcoal hover:bg-luxury-gold text-white text-xs uppercase tracking-widest font-semibold transition-all rounded-sm flex items-center justify-center"
                >
                  {loading ? 'Processing Order...' : 'Place Order & Complete'}
                </button>
              </div>
            </form>
            )
          ) : (
            /* Success confirmation card */
            <div className="p-8 text-center flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ type: 'spring', duration: 0.8 }}
                className="mb-6 p-4 bg-green-50 rounded-full"
              >
                <CheckCircle className="text-green-500 stroke-[1.5]" size={64} />
              </motion.div>

              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-semibold mb-2 block font-sans">
                Order Placed Successfully
              </span>
              <h2 className="font-serif text-3xl font-bold text-luxury-charcoal mb-4">Thank You, {placedOrder?.customerName}</h2>
              <p className="font-sans text-sm text-luxury-stone font-light leading-relaxed max-w-sm mb-6">
                Your luxury soap order has been saved. We've sent a placeholder confirmation receipt to <strong className="font-medium">{placedOrder?.customerEmail}</strong>.
              </p>

              {/* Order Receipt */}
              <div className="w-full bg-luxury-ivory border border-luxury-champagne/20 p-5 text-left text-xs font-sans text-luxury-stone space-y-2 rounded-sm mb-8">
                <div className="flex justify-between border-b border-luxury-champagne/25 pb-2">
                  <strong>Order ID:</strong>
                  <span className="font-semibold text-luxury-charcoal">{placedOrder?._id || placedOrder?.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Customer Phone:</span>
                  <span className="text-luxury-charcoal">{placedOrder?.customerPhone}</span>
                </div>
                <div className="flex justify-between border-b border-luxury-champagne/10 pb-2">
                  <span>Total Amount Paid:</span>
                  <span className="font-bold text-luxury-gold">Rs{placedOrder?.totalAmount.toFixed(2)}</span>
                </div>
                <div className="pt-2 text-[10px] text-center italic text-luxury-stone font-light">
                  Our master artisan will begin curating your box shortly.
                </div>
              </div>

              <button 
                onClick={onClose}
                className="px-8 py-3 bg-luxury-charcoal hover:bg-luxury-gold text-white text-xs uppercase tracking-widest font-semibold transition-colors"
              >
                Back To Shop
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
