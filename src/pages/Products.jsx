import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Modal } from 'react-responsive-modal';
import productsData from '../data/products.json';
import { Heart } from 'lucide-react';

const categories = ["All", "Sofas", "Beds", "Tables", "Chairs", "Accessories"];

export default function Products() {
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [inquireItem, setInquireItem] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const filteredProducts = productsData.filter(p => filter === "All" || p.category === filter);
  const currentProducts = filteredProducts.slice(0, visibleCount);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  return (
    <div className="pt-24 min-h-screen bg-black">
      {/* Hero */}
      <section className="py-20 px-6 text-center bg-dark border-b border-gray-900">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-gold tracking-widest uppercase mb-4">Signature Collection</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Curated pieces available for commission in bespoke finishes.</p>
      </section>

      {/* Filters */}
      <div className="py-8 px-6 overflow-x-auto custom-scrollbar border-b border-gray-900">
        <div className="flex justify-center space-x-6 md:space-x-12 min-w-max mx-auto px-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setFilter(cat); setVisibleCount(6); }}
              className={`text-sm tracking-widest uppercase pb-2 whitespace-nowrap transition-all duration-300 ${filter === cat ? 'text-gold border-b-2 border-gold shadow-[0_2px_10px_rgba(212,175,55,0.3)]' : 'text-gray-500 hover:text-gray-300 border-b-2 border-transparent'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-16 px-6 md:px-12 max-w-[1600px] mx-auto">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence>
            {currentProducts.map(product => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                key={product.id}
                className="group relative bg-[#111] rounded-xl overflow-hidden border border-gray-800"
              >
                {/* Image */}
                <div className="h-80 overflow-hidden relative cursor-pointer" onClick={() => setInquireItem(product)}>
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" loading="lazy" />
                  <div className="absolute top-4 right-4 z-10">
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                      className="p-2 rounded-full bg-black/50 backdrop-blur border border-gray-700 hover:border-gold transition-colors"
                    >
                      <Heart size={20} className={wishlist.includes(product.id) ? "fill-gold text-gold" : "text-gray-400"} />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-gray-500 mb-1 block">{product.category}</span>
                      <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors">{product.name}</h3>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="space-y-2 mb-6 text-sm border-t border-gray-800 pt-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500 uppercase tracking-widest text-xs">Materials</span>
                      <span className="text-gray-300 text-right">{product.materials}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 uppercase tracking-widest text-xs">Dimensions</span>
                      <span className="text-gray-300 text-right">{product.specs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 uppercase tracking-widest text-xs">Lead Time</span>
                      <span className="text-gray-300 text-right">{product.leadTime}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setInquireItem(product)}
                    className="w-full py-4 border border-gold text-gold hover:bg-gold hover:text-black uppercase tracking-widest text-xs font-bold transition-colors"
                  >
                    Inquire Now
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visibleCount < filteredProducts.length && (
          <div className="text-center mt-16">
            <button 
              onClick={() => setVisibleCount(prev => prev + 6)}
              className="px-10 py-4 bg-transparent border border-gray-600 hover:border-white text-gray-300 hover:text-white uppercase tracking-widest text-sm transition-colors"
            >
              Load More
            </button>
          </div>
        )}
      </section>

      {/* Inquiry Modal */}
      <Modal open={!!inquireItem} onClose={() => setInquireItem(null)} center classNames={{ modal: 'max-w-md w-full p-8 bg-dark rounded-xl border border-gray-800' }}>
        {inquireItem && (
          <div>
            <h2 className="text-2xl font-serif text-gold mb-2 text-center">Inquire About</h2>
            <h3 className="text-xl text-white text-center mb-6 uppercase tracking-wider">{inquireItem.name}</h3>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry Sent! Our team will contact you shortly.'); setInquireItem(null); }}>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Name</label>
                <input type="text" required className="w-full bg-black border border-gray-700 text-white p-3 focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Email</label>
                <input type="email" required className="w-full bg-black border border-gray-700 text-white p-3 focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Message (Optional)</label>
                <textarea rows="3" className="w-full bg-black border border-gray-700 text-white p-3 focus:border-gold focus:outline-none transition-colors resize-none" placeholder="I am interested in customizing this piece..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-gold text-black uppercase tracking-widest font-bold hover:bg-yellow-500 transition-colors mt-4">
                Send Inquiry
              </button>
            </form>
          </div>
        )}
      </Modal>
    </div>
  );
}
