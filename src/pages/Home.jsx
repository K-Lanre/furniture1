import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import portfolioData from "../data/portfolio.json";
import SectionCard from "../components/SectionCard";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

export default function Home() {
  const navigate = useNavigate();
  const featuredProjects = portfolioData.slice(0, 3);

  const services = [
    { title: "Bespoke Design", image: "/diningset.jfif" },
    {
      title: "Premium Materials",
      image: "/premiumMaterial.jfif",
    },
    {
      title: "Expert Manufacturing",
      image: "/manufacturing.jfif",
    },
    {
      title: "White-Glove Delivery",
      image: "/delivery.jfif",
    },
  ];

  return (
    <div className="bg-black mb-0 overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/luxy2.jfif"
            alt="Luxury Dark Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-gold tracking-widest uppercase mb-6 drop-shadow-lg"
          >
            Made-To-Measure
            <br />
            Luxury Furniture
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl md:text-3xl text-gray-300 font-light mb-12 max-w-3xl"
          >
            Bespoke Interiors for Discerning Tastes
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link
              to="/portfolio"
              className="px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 tracking-widest uppercase font-medium text-sm"
            >
              View Portfolio
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-gold border border-gold text-black hover:bg-yellow-500 hover:border-yellow-500 transition-all duration-300 tracking-widest uppercase font-medium text-sm"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-dark">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-gold tracking-widest uppercase mb-4">
              Featured Projects
            </h2>
            <div className="h-0.5 w-24 bg-gold mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Discover our most recent masterworks. Every space tells a unique
              story of refinement and precision engineering.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredProjects.map((project) => (
              <motion.div key={project.id} variants={fadeInUp}>
                <SectionCard
                  image={project.image}
                  title={project.title}
                  desc={project.desc}
                  linkText="View Details"
                  onClick={() => navigate("/portfolio")}
                />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-16 text-center">
            <Link
              to="/portfolio"
              className="inline-block border-b border-gold text-gold pb-1 uppercase tracking-widest text-sm hover:text-yellow-400 transition-colors"
            >
              Explore All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-black">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-800 pb-8">
            <div>
              <h2 className="text-3xl font-serif text-gold tracking-widest uppercase mb-4">
                Our Expertise
              </h2>
              <p className="text-gray-400 max-w-lg">
                From initial sketch to final installation, our comprehensive
                services guarantee flawless execution.
              </p>
            </div>
            <Link
              to="/services"
              className="mt-6 md:mt-0 px-6 py-3 border border-gray-700 text-gray-300 hover:border-gold hover:text-gold transition-colors tracking-widest uppercase text-xs"
            >
              All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link
                to="/services"
                key={index}
                className="group relative overflow-hidden rounded-lg aspect-square"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                <h3 className="absolute bottom-6 left-6 text-xl font-serif text-gold uppercase tracking-wider group-hover:text-yellow-400 transition-colors">
                  {service.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Feed / Visuals */}
      <section className="py-24 px-6 bg-dark">
        <div className="container mx-auto max-w-7xl text-center mb-12">
          <h2 className="text-2xl font-serif text-white tracking-widest uppercase">
            @FurnitureCo
          </h2>
          <p className="text-gray-500 mt-2">Follow our process on Instagram</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4 max-w-full overflow-hidden px-2 md:px-0">
          {[
            "https://images.unsplash.com/photo-1540574163026-643ea20abc46?w=600&q=80",
            "/villa.jfif",
            "/hotel.jfif",
            "/OasisCanopyBed.jfif",
            "/exclusive.jfif",
          ].map((img, i) => (
            <div
              key={i}
              className="aspect-square bg-gray-900 group relative overflow-hidden cursor-pointer rounded-lg hover:shadow-xl hover:shadow-yellow-500/20 transition-all"
            >
              <img
                src={img}
                alt="Instagram post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-gold font-serif text-xl">+</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
