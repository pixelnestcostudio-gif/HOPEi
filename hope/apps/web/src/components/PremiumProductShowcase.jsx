
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button.jsx";
import { ArrowRight } from 'lucide-react';

const PremiumProductShowcase = () => {
  return (
    <section id="collection" className="py-32 md:py-56 bg-background relative z-20">
      {/* Noise Texture for continuity */}
      <div className="noise-overlay" />
      
      {/* Subtle Warm Lighting Behind Product */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-primary/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Editorial Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16 md:mb-24 flex flex-col items-center"
        >
          <span className="text-primary text-[10px] md:text-xs uppercase tracking-[0.4em] mb-6 font-medium">
            Signature Edition
          </span>
        </motion.div>

        {/* Dramatic Featured Product */}
        <div className="w-full md:w-[65vw] max-w-5xl mx-auto relative flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative group luxury-shadow-lg bg-card overflow-hidden w-full"
          >
            {/* Cinematic Aspect Ratio container */}
            <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden">
              <img 
                src="https://horizons-cdn.hostinger.com/8b095b45-12ab-43e8-8814-ba87cc2c4a18/2d580bdf3cbe956dcda70c3d68d1820f.jpg" 
                alt="HOPE Signature Collection Noir Essential" 
                className="w-full h-full object-cover transition-transform duration-[1.5s] cubic-bezier(0.25, 0.1, 0.25, 1) group-hover:scale-[1.08] origin-center opacity-90 group-hover:opacity-100"
              />
              
              {/* Internal Shadow overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.8)] pointer-events-none" />
            </div>
          </motion.div>

          {/* Minimal Pricing, Details & CTA Reveal */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-12 md:mt-16 text-center flex flex-col items-center w-full"
          >
            <h3 className="font-serif text-2xl md:text-4xl text-foreground font-medium tracking-wide mb-4">
              Noir Essential
            </h3>
            <p className="text-foreground/50 text-xs md:text-sm uppercase tracking-[0.2em] mb-8 font-light max-w-md leading-relaxed">
              Precision tailored. Uncompromising aesthetic.
            </p>
            <div className="flex items-center gap-6 text-xl md:text-2xl font-serif text-primary mb-12">
              <span className="opacity-80">₹1,299</span>
            </div>

            {/* Premium CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              className="w-full max-w-[280px]"
            >
              <Button
                asChild
                className="group relative w-full h-auto px-8 py-5 md:px-10 md:py-6 bg-primary text-primary-foreground hover:bg-primary rounded-none shadow-[0_15px_30px_-10px_hsla(43,65%,60%,0.3)] hover:shadow-[0_20px_40px_-10px_hsla(43,65%,60%,0.5)] overflow-hidden transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-105"
              >
                <a 
                  href="https://wa.me/918146132889" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-4 text-xs md:text-sm tracking-[0.2em] uppercase font-semibold"
                >
                  <span className="relative z-10">Order Now</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 relative z-10 transition-transform duration-500 group-hover:translate-x-1" />
                  
                  {/* Subtle hover shine effect */}
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default PremiumProductShowcase;
