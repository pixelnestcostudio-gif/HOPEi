
import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-background relative pt-32 pb-16 overflow-hidden">
      {/* Subtle warm glow behind footer */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[120px] pointer-events-none rounded-t-full" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center gap-12">
          
          {/* Brand Focus */}
          <div className="flex flex-col items-center gap-4">
            <span className="font-serif text-4xl md:text-5xl font-bold tracking-[0.3em] text-foreground ml-[0.3em]">
              HOPE
            </span>
            <span className="text-xs uppercase tracking-[0.4em] text-foreground/50">
              Designed in India
            </span>
          </div>
          
          {/* Minimal Links */}
          <div className="flex items-center gap-8 md:gap-12 mt-4">
            <a 
              href="https://wa.me/918146132889" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <div className="p-4 rounded-full border border-white/10 bg-white/5 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-500 ease-out">
                <MessageCircle className="w-5 h-5 text-foreground/70 group-hover:text-primary transition-colors duration-500" />
              </div>
              <span className="hidden sm:block text-xs uppercase tracking-[0.2em] text-foreground/70 group-hover:text-foreground transition-colors duration-500">
                Inquire
              </span>
            </a>
            
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <div className="p-4 rounded-full border border-white/10 bg-white/5 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-500 ease-out">
                <Instagram className="w-5 h-5 text-foreground/70 group-hover:text-primary transition-colors duration-500" />
              </div>
              <span className="hidden sm:block text-xs uppercase tracking-[0.2em] text-foreground/70 group-hover:text-foreground transition-colors duration-500">
                Instagram
              </span>
            </a>
          </div>
        </div>

        {/* Minimal Copyright Bottom */}
        <div className="mt-32 flex justify-center items-center">
          <p className="text-[10px] text-foreground/40 tracking-[0.3em] uppercase">
            &copy; {new Date().getFullYear()} HOPE Label
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
