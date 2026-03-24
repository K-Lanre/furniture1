import React from "react";
import { motion } from "framer-motion";

export default function About() {
  const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "50+", label: "Premium Materials" },
    { value: "100%", label: "Custom Crafted" },
    { value: "5yr", label: "Comprehensive Warranty" },
  ];

  const team = [
    {
      name: "Adebayo O.",
      role: "Founder & Master Craftsman",
      image:
        "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&q=80",
    },
    {
      name: "Victoria E.",
      role: "Lead Interior Designer",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    },
    {
      name: "Samuel T.",
      role: "Head of Manufacturing",
      image:
        "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&q=80",
    },
  ];

  return (
    <div className="pt-24 bg-black">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/precissioncrafting.jfif"
            alt="Workshop Woodworking"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 px-6 max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-gold tracking-widest uppercase mb-6"
          >
            Our Craftsmanship
            <br />
            Since 2015
          </motion.h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-6 md:px-12 bg-dark">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-12">
            <div className="w-full md:w-1/3">
              <h2 className="text-3xl font-serif text-gold uppercase tracking-widest sticky top-32">
                The Legacy of Wood
              </h2>
            </div>
            <div className="w-full md:w-2/3 space-y-6 text-gray-300 leading-relaxed">
              <p className="text-lg">
                Founded in a small workshop in Lagos, Furniture Co. was born out
                of a profound respect for West African hardwoods and a desire to
                elevate local craftsmanship to global luxury standards. We
                believe that furniture should not be merely assembled, but
                sculpted.
              </p>
              <p className="text-lg">
                Today, as a premium family-run enterprise, we employ dozens of
                master carpenters, upholsterers, and designers. We control every
                step of the process—from selecting the raw Iroko logs to the
                final application of natural beeswax—ensuring an absolute
                absence of compromise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-black border-y border-gray-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-serif text-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-widest text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 bg-dark overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl font-serif text-gold tracking-widest uppercase mb-16">
            The Journey
          </h2>
          <div className="flex flex-col md:flex-row justify-between relative space-y-12 md:space-y-0">
            {/* Line connecting milestones (hidden on mobile, visible on desktop) */}
            <div className="hidden md:block absolute top-[24px] left-0 w-full h-[1px] bg-gray-800 z-0"></div>

            {[
              {
                year: "2015",
                title: "Founded in Surulere",
                desc: "Started as a 2-man bespoke carpentry workshop.",
              },
              {
                year: "2020",
                title: "First Export",
                desc: "Sent our first complete living set to a client in London.",
              },
              {
                year: "2026",
                title: "Luxury Line Launch",
                desc: "Inaugurated our Victoria Island showroom.",
              },
            ].map((item, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                key={i}
                className="relative z-10 flex flex-col items-center text-center w-full md:w-1/3 px-4"
              >
                <div className="w-12 h-12 rounded-full bg-black border border-gold flex items-center justify-center text-gold font-serif mb-6 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                </div>
                <h3 className="text-2xl font-serif text-white mb-2">
                  {item.year}
                </h3>
                <h4 className="text-md uppercase tracking-widest text-gold mb-3">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl font-serif text-gold tracking-widest uppercase mb-16">
            The Masters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-2 border-transparent group-hover:border-gold transition-colors duration-500 p-1">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <h3 className="text-xl font-serif text-white mb-1 group-hover:text-gold transition-colors">
                  {member.name}
                </h3>
                <p className="text-sm uppercase tracking-widest text-gray-500">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
