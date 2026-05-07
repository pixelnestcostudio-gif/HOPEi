
import React from 'react';
import { MessageCircle } from 'lucide-react';

const ProductCard = ({ image, name, description, price }) => {
  return (
    <div className="group flex flex-col gap-6">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-8">
          <a 
            href="https://wa.me/918146132889"
            target="_blank"
            rel="noopener noreferrer"
            className="translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-white text-black px-8 py-3 flex items-center gap-2 hover:bg-accent hover:text-white"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium uppercase tracking-wider">Order Now</span>
          </a>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col items-center text-center gap-2">
        <h3 className="font-serif text-xl text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
        <span className="text-lg font-medium text-foreground mt-2">{price}</span>
      </div>
    </div>
  );
};

export default ProductCard;
