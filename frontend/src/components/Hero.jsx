import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollDown = (e) => {
    e.preventDefault();
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center bg-luxury-ivory overflow-hidden px-6 py-20">
      
      {/* Background Subtle Elements */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-luxury-champagne/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Animated Brand Intro */}
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs uppercase tracking-[0.4em] text-luxury-gold font-semibold mb-6 block font-sans"
        >
          Handcrafted Organic Artisanal Soap
        </motion.span>
        
        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-luxury-charcoal leading-tight mb-8"
        >
          Nourish Your Body <br/>
          With <span className="font-light italic text-luxury-gold font-serif">Pure Nature</span>
        </motion.h1>
        
        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans text-base md:text-lg text-luxury-stone font-light leading-relaxed max-w-2xl mb-12 tracking-wide"
        >
          PureLux crafts soaps using only organic, cold-pressed plant oils, nutrient-rich milks, and fresh botanical extracts. No synthetics, no parabens—just absolute organic luxury.
        </motion.p>
        
        {/* Call to Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <a 
            href="#collection" 
            onClick={scrollDown}
            className="px-8 py-4 bg-luxury-charcoal text-white font-sans text-xs uppercase tracking-widest font-semibold hover:bg-luxury-gold transition-colors duration-300 shadow-xl shadow-luxury-charcoal/10 flex items-center justify-center group"
          >
            Explore Collection
            <ArrowDown size={14} className="ml-2 group-hover:translate-y-1 transition-transform" />
          </a>
          <a 
            href="#story" 
            className="px-8 py-4 border border-luxury-charcoal text-luxury-charcoal font-sans text-xs uppercase tracking-widest font-semibold hover:bg-luxury-charcoal hover:text-white transition-all duration-300"
          >
            Our Story
          </a>
        </motion.div>
      </div>

      {/* Decorative vertical gold line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-luxury-champagne/30 to-transparent" />
    </section>
  );
}
