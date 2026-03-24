import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Modal } from 'react-responsive-modal';
import 'react-responsive-modal/styles.css';
import portfolioData from '../data/portfolio.json';

const categories = ["All", "Residential", "Commercial"];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = portfolioData.filter(p => filter === "All" || p.category === filter);
  const currentProjects = filteredProjects.slice(0, visibleCount);

  const loadMore = () => setVisibleCount(prev => prev + 6);

  return (
    <div className="pt-24 min-h-screen bg-black">
      {/* Hero */}
      <section className="relative py-24 px-6 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-gold tracking-widest uppercase mb-6">Our Craftsmanship<br/>Portfolio</h1>
        <div className="h-0.5 w-32 bg-gold mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">A curated selection of our finest completed commissions across West Africa.</p>
      </section>

      {/* Filters */}
      <div className="flex justify-center space-x-4 md:space-x-8 mb-12 px-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => { setFilter(cat); setVisibleCount(6); }}
            className={`text-sm uppercase tracking-widest pb-2 transition-all duration-300 ${filter === cat ? 'text-gold border-b-2 border-gold' : 'text-gray-500 hover:text-gray-300 border-b-2 border-transparent'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <section className="px-6 md:px-12 max-w-[1600px] mx-auto pb-24">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {currentProjects.map(project => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={project.id}
                className="group relative cursor-pointer overflow-hidden rounded-xl shadow-2xl hover:shadow-yellow-500/25 aspect-[4/5] bg-dark"
                onClick={() => setSelectedProject(project)}
              >
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-gold text-xs tracking-widest font-bold uppercase mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-serif text-white mb-2">{project.title}</h3>
                  <span className="text-xs uppercase tracking-widest border-b border-gray-500 pb-1 text-gray-300 group-hover:text-gold group-hover:border-gold transition-colors opacity-0 group-hover:opacity-100">
                    View Gallery
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visibleCount < filteredProjects.length && (
          <div className="text-center mt-16">
            <button 
              onClick={loadMore}
              className="px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Load More
            </button>
          </div>
        )}
      </section>

      {/* Project Modal */}
      <Modal open={!!selectedProject} onClose={() => setSelectedProject(null)} center classNames={{ modal: 'max-w-4xl w-full p-0 overflow-hidden' }}>
        {selectedProject && (
          <div className="bg-[#1a1a1a] flex flex-col md:flex-row h-full max-h-[90vh]">
            <div className="w-full md:w-1/2 h-64 md:h-auto">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto custom-scrollbar">
              <h2 className="text-3xl font-serif text-gold mb-2">{selectedProject.title}</h2>
              <span className="text-xs uppercase tracking-widest text-gray-400 mb-8 block">{selectedProject.category}</span>
              
              <div className="mb-8">
                <h4 className="text-white uppercase tracking-widest text-sm mb-3">The Story</h4>
                <p className="text-gray-400 leading-relaxed text-sm">{selectedProject.story}</p>
                <p className="text-gray-400 leading-relaxed mt-4 text-sm">{selectedProject.desc}</p>
              </div>

              <div>
                <h4 className="text-white uppercase tracking-widest text-sm mb-3">Key Materials</h4>
                <ul className="space-y-2">
                  {selectedProject.materials.map((mat, i) => (
                    <li key={i} className="flex items-center text-gray-400 text-sm">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full mr-3"></span>
                      {mat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
