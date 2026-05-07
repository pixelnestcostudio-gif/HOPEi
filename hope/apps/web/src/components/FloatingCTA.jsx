
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const FloatingCTA = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 2, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed bottom-6 right-6 z-50 md:bottom-10 md:right-10"
    >
      <a
        href="https://wa.me/918146132889"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center gap-3 bg-secondary/80 backdrop-blur-md border border-white/10 text-foreground px-6 py-4 rounded-full glow-hover luxury-shadow-lg overflow-hidden relative"
        aria-label="Order via WhatsApp"
      >
        {/* Subtle inner highlight */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <MessageCircle className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-500 ease-out" />
        <span className="font-medium text-sm tracking-widest uppercase relative z-10 hidden sm:block">
          Order via WhatsApp
        </span>
      </a>
    </motion.div>
  );
};

export default FloatingCTA;
