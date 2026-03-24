import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  {
    title: "Bespoke Design",
    image:
      "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=800&q=80",
    features: [
      "Personal Consultation",
      "Ergonomic Assessment",
      "3D Spatial Rendering",
      "Material Curation",
    ],
  },
  {
    title: "Premium Materials",
    image: "/premiumMaterial.jfif",
    features: [
      "Hand-selected Hardwoods",
      "Top-grain Italian Leathers",
      "Bespoke Metal Forging",
      "Performance Fabrics",
    ],
  },
  {
    title: "Expert Manufacturing",
    image: "/manufacturing.jfif",
    features: [
      "7-Stage Joinery Process",
      "Precision CNC Routing",
      "Hand-Tufted Upholstery",
      "Multi-layer French Polish",
    ],
  },
  {
    title: "White-Glove Delivery",
    image: "/delivery.jfif",
    features: [
      "Climate-Controlled Transport",
      "Professional Installation",
      "Site Cleanup",
      "Aftercare Briefing",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function Services() {
  return (
    <div className="pt-24 bg-black min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600607687931-cebf005d5224?w=1920&q=80"
            alt="Materials Moodboard"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-gold tracking-widest uppercase mb-6"
          >
            Custom Furniture
            <br />
            Solutions
          </motion.h1>
          <div className="h-0.5 w-32 bg-gold mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg md:text-xl">
            Uncompromising quality at every stage of creation.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-dark rounded-xl overflow-hidden border border-gray-900 group shadow-xl"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-gold uppercase tracking-widest mb-6 border-b border-gray-800 pb-4">
                  {service.title}
                </h3>
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-gray-300">
                      <span className="text-gold mr-3 mt-1 text-sm">◆</span>
                      <span className="text-sm tracking-wide">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-block w-full text-center py-4 border border-gold text-gold hover:bg-gold hover:text-black uppercase tracking-widest text-sm font-medium transition-colors"
                >
                  Contact for Quote
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Layer */}
      <section className="py-24 px-6 text-center border-t border-gray-900 bg-dark">
        <h2 className="text-3xl font-serif text-gold mb-6">
          Ready to Commission a Piece?
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          Our design team is available for immediate consultation in Lagos or
          via video call globally.
        </p>
        <Link
          to="/contact"
          className="px-10 py-5 bg-gold text-black uppercase tracking-widest text-sm font-bold hover:bg-yellow-500 transition-colors"
        >
          Schedule Consultation
        </Link>
      </section>
    </div>
  );
}
