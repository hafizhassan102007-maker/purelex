import React, { useRef, useState } from 'react';
import { Leaf, Award, Recycle } from 'lucide-react';
import { motion } from 'framer-motion';
import addVideo from '../add.mp4';
import makeVideo from '../make.mp4';
import make1Video from '../make1.mp4';
import finishPhoto from '../refine.png';

export default function StorySection() {
  const pillars = [
    {
      icon: <Leaf className="text-luxury-gold stroke-[1.2]" size={36} />,
      title: "100% Organic Sourcing",
      description: "We use only certified organic, raw plant botanicals, nourishing goat milk, and pure essential oils. Free from synthetic chemicals, sulfates, and parabens."
    },
    {
      icon: <Award className="text-luxury-gold stroke-[1.2]" size={36} />,
      title: "Artisanal Cold-Process",
      description: "Our soaps are hand-stirred in small batches and cured for six weeks. This cold saponification process fully preserves the therapeutic properties of our organic oils."
    },
    {
      icon: <Recycle className="text-luxury-gold stroke-[1.2]" size={36} />,
      title: "Eco-Conscious Promise",
      description: "We are committed to our planet. Every PureLux soap is 100% biodegradable and wrapped in FSC-certified plastic-free, recyclable luxury paper packaging."
    }
  ];

  const videoProcess = [
    {
      title: "Nourishes the Skin",
      description: "Discover the transformative power of our organic ingredients that nourish, hydrate, and soothe your skin.",
      src: addVideo,
      type: 'video',
    },
    {
      title: "Making the Mix",
      description: "Watch how each formula is carefully blended from organic botanicals and pure essential oils.",
      src: makeVideo,
      type: 'video',
    },
    {
      title: "Pouring & Packaging",
      description: "See how our bars are poured, set, and packaged with artisanal care.",
      src: make1Video,
      type: 'video',
    },
    {
      title: "Artisan Finish",
      description: "Final quality checks and packaging prepare each bar for its luxurious debut.",
      src: finishPhoto,
      type: 'image',
    },
  ];

  const videoRefs = useRef([]);
  const [playing, setPlaying] = useState({});

  const handlePlay = (index) => {
    const video = videoRefs.current[index];
    if (video) {
      video.play();
      setPlaying((prev) => ({ ...prev, [index]: true }));
    }
  };

  const handleStop = (index) => {
    const video = videoRefs.current[index];
    if (video) {
      video.pause();
      video.currentTime = 0;
      setPlaying((prev) => ({ ...prev, [index]: false }));
    }
  };

  const handleEnded = (index) => {
    setPlaying((prev) => ({ ...prev, [index]: false }));
  };

  return (
    <section id="story" className="w-full bg-luxury-alabaster py-24 px-6 border-y border-luxury-champagne/15">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-semibold mb-3 block font-sans">
            Our Philosophy
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-luxury-charcoal mb-6">
            The PureLex Standard of Craft
          </h2>
          <p className="font-sans text-base text-luxury-stone font-light leading-relaxed">
            We believe that daily self-care should be pure and restorative. Each bar is designed as an sensory art piece that hydrates, cleanses, and heals.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white p-10 border border-luxury-champagne/10 shadow-sm flex flex-col items-center text-center group hover:shadow-xl hover:border-luxury-gold/20 transition-all duration-500 rounded-sm"
            >
              <div className="mb-6 p-4 bg-luxury-ivory rounded-full group-hover:scale-110 transition-transform duration-500">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-luxury-charcoal mb-4">
                {pillar.title}
              </h3>
              <p className="font-sans text-sm text-luxury-stone font-light leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Factory Work Process Video Scroll */}
        <div className="mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-semibold block font-sans mb-2">
                Factory Process
              </span>
              <h3 className="font-serif text-3xl font-bold text-luxury-charcoal">
                Watch Our Production Journey
              </h3>
            </div>
            <span className="text-sm text-luxury-stone">
              Swipe or scroll sideways to explore.
            </span>
          </div>

          <div className="flex flex-row gap-6 overflow-x-auto px-4 pb-4 snap-x snap-mandatory sm:px-0">
            {videoProcess.map((video, index) => (
              <div key={index} className="w-[calc(100vw-2rem)] sm:w-[340px] flex-shrink-0 snap-center bg-white border border-luxury-champagne/10 rounded-3xl shadow-sm overflow-hidden">
                <div className="h-56 bg-luxury-ivory relative">
                  {video.type === 'video' && video.src ? (
                    <video
                      ref={(el) => (videoRefs.current[index] = el)}
                      src={video.src}
                      title={video.title}
                      className="w-full h-full object-cover"
                      onEnded={() => handleEnded(index)}
                    />
                  ) : video.type === 'image' && video.src ? (
                    <img
                      src={video.src}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-center px-6">
                      <p className="text-sm text-luxury-stone font-semibold">
                        Video coming soon.
                      </p>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h4 className="font-serif text-xl font-semibold text-luxury-charcoal mb-2">
                    {video.title}
                  </h4>
                  <p className="font-sans text-sm text-luxury-stone leading-relaxed">
                    {video.description}
                  </p>
                </div>
                {video.type === 'video' && (
                  <div className="flex items-center justify-center gap-3 border-t border-luxury-champagne/10 p-4 bg-luxury-ivory">
                    <button
                      onClick={() => handlePlay(index)}
                      disabled={!video.src}
                      className="rounded-full bg-luxury-gold px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Play
                    </button>
                    <button
                      onClick={() => handleStop(index)}
                      disabled={!video.src}
                      className="rounded-full border border-luxury-gold px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-luxury-charcoal transition hover:bg-luxury-gold/10 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Stop
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mini Quote Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-24 text-center border-t border-luxury-champagne/10 pt-16 max-w-3xl mx-auto"
        >
          <p className="font-serif text-2xl md:text-3xl italic text-luxury-stone font-light leading-relaxed">
            "Soap should be organic medicine for the skin, and a luxurious breath of fresh air for the mind."
          </p>
          <span className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-semibold mt-4 block font-sans">
            — PureLex Master Soapmaker
          </span>
        </motion.div>

      </div>
    </section>
  );
}
