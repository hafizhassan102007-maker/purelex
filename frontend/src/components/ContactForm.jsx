import React, { useState } from 'react';
import { apiFetch } from '../api';
import { Send, CheckCircle, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill out all fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await apiFetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('Failed to connect to the server. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-luxury-alabaster py-24 px-6 border-t border-luxury-champagne/15">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16">
        
        {/* Info Column */}
        <div className="w-full md:w-2/5 flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-semibold mb-3 block font-sans">
            Inquiries
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-luxury-charcoal mb-6 leading-tight">
            Connect With PureLux
          </h2>
          <p className="font-sans text-sm text-luxury-stone font-light leading-relaxed mb-8">
            Have questions about our curing process, soap ingredients, custom batches for events, or wholesale opportunities? Drop us a line.
          </p>

          <div className="space-y-4">
            <div className="flex items-start space-x-3 text-xs font-sans text-luxury-stone font-light">
              <HelpCircle size={16} className="text-luxury-gold flex-shrink-0" />
              <div>
                <strong className="font-medium text-luxury-charcoal block">Custom Batches</strong>
                We curate custom scents for weddings and premium spa experiences.
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="w-full md:w-3/5 bg-white p-8 md:p-10 border border-luxury-champagne/10 shadow-sm rounded-sm">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Your Name
                  </label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Florence Nightingale"
                    className="w-full px-4 py-3.5 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="florence@purelux.com"
                    className="w-full px-4 py-3.5 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Message
                  </label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Write your inquiries or feedback here..."
                    className="w-full px-4 py-3.5 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-500 text-xs font-sans font-light">{error}</p>
                )}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-luxury-charcoal hover:bg-luxury-gold text-white text-xs uppercase tracking-widest font-semibold transition-all rounded-sm flex items-center justify-center space-x-2"
                >
                  <span>{loading ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
                  <Send size={12} />
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center"
              >
                <div className="mb-4 p-3 bg-green-50 rounded-full text-green-500">
                  <CheckCircle size={40} className="stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-xl font-bold text-luxury-charcoal mb-2">Message Sent</h3>
                <p className="font-sans text-xs text-luxury-stone font-light max-w-sm mb-6">
                  Thank you for connecting. We have received your inquiry and our brand representative will contact you shortly.
                </p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="px-6 py-2.5 border border-luxury-charcoal text-luxury-charcoal text-xs uppercase tracking-widest font-semibold hover:bg-luxury-charcoal hover:text-white transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
