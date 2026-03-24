import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Modal } from 'react-responsive-modal';
import blogData from '../data/blog.json';

const categories = ["All", "Trends", "Materials", "Process", "Case Studies"];

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts = blogData.filter(p => filter === "All" || p.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-black">
      {/* Hero */}
      <section className="py-24 px-6 text-center bg-dark">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-gold tracking-widest uppercase mb-6">Design Insights<br/>& Trends</h1>
        <div className="h-0.5 w-24 bg-gold mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          The journal of Furniture Co. Exploring high-end interior architecture, sustainable material sourcing, and the evolution of West African design.
        </p>
      </section>

      {/* Filters */}
      <div className="py-8 px-6 overflow-x-auto custom-scrollbar border-b border-gray-900 sticky top-20 z-40 bg-black/95 backdrop-blur-md">
        <div className="flex justify-center space-x-6 md:space-x-12 min-w-max mx-auto px-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-sm tracking-widest uppercase pb-2 whitespace-nowrap transition-all duration-300 ${filter === cat ? 'text-gold border-b-2 border-gold shadow-[0_2px_10px_rgba(212,175,55,0.3)]' : 'text-gray-500 hover:text-gray-300 border-b-2 border-transparent'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <section className="py-24 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-12 gap-y-20">
          <AnimatePresence>
            {filteredPosts.map((post, index) => (
              <motion.article 
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                key={post.id} 
                className="group cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className="aspect-[16/9] overflow-hidden rounded-xl mb-6 shadow-2xl relative">
                  <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-sm px-4 py-2 border border-gray-800 rounded">
                    <span className="text-gold text-xs uppercase tracking-widest">{post.category}</span>
                  </div>
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-80 group-hover:opacity-100" loading="lazy" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-500 text-sm tracking-widest uppercase">{post.date}</span>
                  </div>
                  <h2 className="text-3xl font-serif text-white mb-4 group-hover:text-gold transition-colors">{post.title}</h2>
                  <p className="text-gray-400 leading-relaxed mb-6">{post.excerpt}</p>
                  <span className="inline-block text-xs uppercase tracking-widest border-b border-gold pb-1 text-white group-hover:text-gold transition-colors font-bold">
                    Read More
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Article Modal View */}
      <Modal open={!!selectedPost} onClose={() => setSelectedPost(null)} center classNames={{ modal: 'max-w-4xl w-full p-0 bg-[#0a0a0a] rounded-xl overflow-hidden shadow-2xl border border-gray-900' }}>
        {selectedPost && (
          <div className="max-h-[85vh] overflow-y-auto custom-scrollbar origin-top">
            <div className="h-[40vh] relative">
              <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-90" />
            </div>
            <div className="p-8 md:p-16 relative -mt-32 z-10">
              <span className="inline-block text-gold text-xs uppercase tracking-widest mb-4 border border-gold px-3 py-1 bg-black/50 backdrop-blur">{selectedPost.category}</span>
              <h1 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">{selectedPost.title}</h1>
              <div className="flex items-center text-sm tracking-widest uppercase text-gray-500 mb-12 border-b border-gray-900 pb-8">
                <span>By Furniture Co. Editorial</span>
                <span className="mx-4 text-gold">•</span>
                <span>{selectedPost.date}</span>
              </div>
              <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-gray-300 leading-loose text-lg font-light">{selectedPost.content}</p>
                {/* Simulated extensive content for visual flow */}
                <p className="text-gray-300 leading-loose text-lg font-light mt-6">
                  Furthermore, the integration of these concepts requires an uncompromising dedication to material fidelity. We analyze the tension and sheer strengths of our joints over simulated decades. The patina that develops on our solid brass fixtures is not an accident of time, but a designed feature intended to record the history of the piece's use within the home.
                </p>
                <div className="my-12 p-8 border-l-4 border-gold bg-[#111] italic text-xl text-gray-200">
                  "Architecture creates the space; furniture creates the soul."
                </div>
                <p className="text-gray-300 leading-loose text-lg font-light mt-6">
                  This rigorous methodology ensures that a Furniture Co. commission is not a transient object, but an heirloom engineered to traverse generations without losing an iota of its structural or aesthetic integrity.
                </p>
              </div>
              
              {/* Static Comments Section */}
              <div className="mt-20 pt-12 border-t border-gray-900">
                <h3 className="text-2xl font-serif text-gold mb-8">Discussion</h3>
                <div className="space-y-8">
                  <div className="bg-[#111] p-6 rounded border border-gray-800">
                    <div className="flex justify-between mb-4">
                      <span className="font-bold text-white tracking-wide">E. Okafor</span>
                      <span className="text-gray-600 text-sm">March 16, 2026</span>
                    </div>
                    <p className="text-gray-400">Brilliant analysis. The point about zero-waste integration is particularly salient for modern African manufacturing.</p>
                  </div>
                </div>
                
                <form className="mt-8" onSubmit={(e) => e.preventDefault()}>
                  <textarea className="w-full bg-[#111] border border-gray-800 p-4 text-white focus:border-gold focus:outline-none resize-none" rows="3" placeholder="Join the discussion..."></textarea>
                  <button className="mt-4 px-6 py-2 bg-gold text-black uppercase tracking-widest text-xs font-bold hover:bg-yellow-500 transition-colors">Post Comment</button>
                </form>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
