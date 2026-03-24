import React from 'react';
import { motion } from 'framer-motion';

export default function SectionCard({ image, title, desc, linkText, onClick }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-xl overflow-hidden cursor-pointer shadow-2xl hover:shadow-yellow-500/25 bg-dark"
      onClick={onClick}
    >
      <div className="aspect-[4/5] sm:aspect-square md:aspect-[4/5] overflow-hidden">
        <img 
          src={image} 
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 flex flex-col items-start translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-2xl font-serif text-gold mb-2 drop-shadow-md">{title}</h3>
        <p className="text-gray-300 text-sm line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{desc}</p>
        {linkText && (
          <span className="text-xs font-semibold tracking-widest uppercase text-white border-b border-gold pb-1 group-hover:text-gold transition-colors">
            {linkText}
          </span>
        )}
      </div>
    </motion.div>
  );
}
