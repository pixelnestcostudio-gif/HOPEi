
import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard.jsx';

const ProductsSection = () => {
  const products = [
    {
      id: 1,
      image: "https://horizons-cdn.hostinger.com/8b095b45-12ab-43e8-8814-ba87cc2c4a18/2d580bdf3cbe956dcda70c3d68d1820f.jpg",
      name: "Signature Noir Jacket",
      description: "Tailored perfection in deep charcoal.",
      price: "₹1299"
    },
    {
      id: 2,
      image: "https://horizons-cdn.hostinger.com/8b095b45-12ab-43e8-8814-ba87cc2c4a18/2d580bdf3cbe956dcda70c3d68d1820f.jpg",
      name: "Essential Silk Blend",
      description: "Fluid drape with a subtle sheen.",
      price: "₹1499"
    },
    {
      id: 3,
      image: "https://horizons-cdn.hostinger.com/8b095b45-12ab-43e8-8814-ba87cc2c4a18/2d580bdf3cbe956dcda70c3d68d1820f.jpg",
      name: "Midnight Trench",
      description: "Classic silhouette, modern execution.",
      price: "₹2199"
    },
    {
      id: 4,
      image: "https://horizons-cdn.hostinger.com/8b095b45-12ab-43e8-8814-ba87cc2c4a18/2d580bdf3cbe956dcda70c3d68d1820f.jpg",
      name: "Onyx Trousers",
      description: "Structured fit for everyday elegance.",
      price: "₹1099"
    }
  ];

  return (
    <section id="products" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm uppercase tracking-[0.2em] mb-4"
          >
            The Collection
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-foreground"
          >
            Curated Essentials
          </motion.h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductsSection;
