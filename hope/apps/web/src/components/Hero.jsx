
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    // Ensure video plays even if there are autoplay restrictions (best effort)
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.warn("Video autoplay prevented:", error);
      });
    }
  }, []);

  const scrollToCollection = () => {
    const element = document.getElementById('collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  return (
    <section id="home" className="relative h-[100dvh] w-full overflow-hidden bg-background">
      {/* Noise Texture Overlay for Luxury Campaign Feel */}
      <div className="noise-overlay" />

      {/* Cinematic Video Background */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105" // Slight scale to hide edges during movement
        >
          <source src="https://cdn.imageurlgenerator.com/uploads/d742d918-d59f-4f3f-9955-c79910a6ccc7.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark Overlay for Text Readability - carefully tuned */}
      <div className="absolute inset-0 bg-background/55 z-10" />
      
      {/* Subtle warm gradient wash from bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-80" />

      {/* Text Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center mt-12"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-[100px] sm:text-[140px] md:text-[180px] lg:text-[220px] font-serif font-medium text-foreground tracking-widest leading-none ml-[0.1em]"
            style={{ textShadow: '0 10px 40px rgba(0,0,0,0.5)' }}
          >
            HOPE
          </motion.h1>
          
          <motion.div variants={itemVariants} className="mt-8 md:mt-12 overflow-hidden flex items-center gap-4">
            <div className="h-[1px] w-8 md:w-16 bg-primary/40" />
            <p className="text-foreground/80 text-xs md:text-sm font-light tracking-[0.4em] uppercase">
              Designed in India
            </p>
            <div className="h-[1px] w-8 md:w-16 bg-primary/40" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToCollection}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 text-foreground/50 hover:text-primary transition-colors duration-500 p-4"
        aria-label="Scroll to collection"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 stroke-[1.5]" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;
