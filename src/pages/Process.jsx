import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Consultation",
    desc: "We begin with a thorough requirements gathering session. In this phase, we analyze the spatial constraints, intended use, and desired aesthetic direction. Our lead designers work directly with the client or architect to establish a clear brief.",
    image: "/consultation.jfif",
  },
  {
    num: "02",
    title: "Design Sketch & Rendering",
    desc: "Our drafting team translates the brief into preliminary hand sketches, followed by highly detailed 3D renders. This allows the client to visualize the final piece within their specific environment before any material is cut.",
    image: "/sketch.jfif",
  },
  {
    num: "03",
    title: "Material Selection",
    desc: "We source only the finest materials. Whether it is sustainably harvested African Iroko, full-grain Italian leather from specialized tanneries, or bespoke brass hardware, every element is scrutinized for perfection and longevity.",
    image: "/hardwood.jfif",
  },
  {
    num: "04",
    title: "Precision Crafting",
    desc: "In our Lagos workshop, master carpenters employ a blend of traditional hand-tooling and advanced CNC machinery. This hybrid approach ensures the soulful touch of an artisan alongside mathematically perfect joinery.",
    image: "/precision.jfif",
  },
  {
    num: "05",
    title: "Perfect Finish",
    desc: "The finishing process is exhausting but vital. Woods undergo up to seven layers of hand-sanding and polishing with natural waxes or high-performance lacquers, while upholstery is meticulously hand-tufted and stitched.",
    image: "/Perfectfinishing.jfif",
  },
  {
    num: "06",
    title: "White-Glove Delivery",
    desc: "Our responsibility does not end at the workshop doors. We provide comprehensive installation services. Our team delivers, assembles, and perfectly positions the piece, leaving the site spotless and the client ecstatic.",
    image: "/delivery.jfif",
  },
];

export default function Process() {
  return (
    <div className="pt-24 bg-black overflow-hidden relative">
      {/* Hero */}
      <section className="py-24 px-6 text-center border-b border-gray-900">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-gold tracking-widest uppercase mb-6">
          From Sketch
          <br />
          To Showroom
        </h1>
        <div className="h-0.5 w-24 bg-gold mx-auto mb-6"></div>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          The anatomy of bespoke furniture making. Discover the rigorous
          six-step methodology that guarantees absolute perfection in every
          piece we commission.
        </p>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
        {/* Center Vertical Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-24 bottom-24 w-px bg-gray-800 -translate-x-1/2 z-0"></div>

        <div className="space-y-24 md:space-y-32">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                key={index}
                className={`relative z-10 flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-12`}
              >
                {/* Image Side */}
                <div className="w-full md:w-1/2">
                  <div
                    className={`relative ${isEven ? "md:pr-12" : "md:pl-12"}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-xl shadow-2xl">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      />
                    </div>
                  </div>
                </div>

                {/* Number Circle (Desktop Center) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-black border-2 border-gold items-center justify-center z-20">
                  <span className="text-gold font-serif text-xl">
                    {step.num}
                  </span>
                </div>

                {/* Text Side */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <div
                    className={`max-w-lg ${isEven ? "md:pl-12" : "md:pr-12 ml-auto text-left"}`}
                  >
                    {/* Number Circle (Mobile) */}
                    <div className="md:hidden flex w-12 h-12 rounded-full border-2 border-gold items-center justify-center mb-6">
                      <span className="text-gold font-serif text-lg">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="text-3xl font-serif text-white mb-6 tracking-wide">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-lg">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
