
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '../components/Hero.jsx';
import PremiumProductShowcase from '../components/PremiumProductShowcase.jsx';
import FloatingCTA from '../components/FloatingCTA.jsx';

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Cinematic loader mimicking a high-end fashion site
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-background min-h-screen text-foreground relative selection:bg-primary/30 selection:text-primary-foreground">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
          >
            <div className="noise-overlay" />
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="text-[10px] uppercase tracking-[0.5em] text-primary mb-8"
            >
              Loading Experience
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-4xl md:text-6xl font-serif tracking-[0.3em] text-foreground ml-[0.3em]"
            >
              HOPE
            </motion.h1>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col w-full"
          >
            <Hero />
            <PremiumProductShowcase />
            <FloatingCTA />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default HomePage;
