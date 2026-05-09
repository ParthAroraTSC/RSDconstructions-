"use client";

import { ArrowUpRight, Calculator, Paintbrush, Building2 } from "lucide-react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    image: "/service-residential.png",
    title: "Residential Construction",
    description: "Crafting homes that stand the test of time.",
    icon: <Calculator className="w-5 h-5 text-gray-400" />,
    baseY: -150, // High top-left starting position
  },
  {
    image: "/service-interior.png",
    title: "Interior Design",
    description: "Designs that reflect your style, soul, and space.",
    icon: <Paintbrush className="w-5 h-5 text-gray-400" />,
    baseY: 50, // Middle-center position
  },
  {
    image: "/service-commercial.png",
    title: "Commercial Construction",
    description: "Built for business, scale, and long-term success.",
    icon: <Building2 className="w-5 h-5 text-gray-400" />,
    baseY: 250, // Low bottom-right position
  }
];

export default function ServicesSection() {
  return (
    <section className="w-full py-48 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header - Matching Screenshot Pattern */}
        <div className="text-center max-w-3xl mx-auto mb-48 space-y-6">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-bold text-gray-900 tracking-tighter"
          >
            The Foundation of Excellence
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg md:text-xl leading-relaxed font-light"
          >
            <span className="font-semibold text-gray-900">The Foundation of Excellence</span> We believe in delivering exceptional construction solutions through a systematic approach that prioritizes quality, safety, and brilliance.
          </motion.p>
        </div>

        {/* Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20 items-start">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              service={service} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  // Use CSS margin-top to replicate the staggered grid effect without intense JS parallax
  const getStaggerMargin = () => {
    if (index === 0) return "lg:-mt-12";
    if (index === 1) return "lg:mt-12";
    return "lg:mt-36";
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`group relative bg-[#0A1A2F] rounded-[3.5rem] overflow-hidden shadow-2xl flex flex-col h-full border border-white/5 transition-all duration-500 hover:shadow-orange-500/30 hover:-translate-y-2 ${getStaggerMargin()}`}
    >
      {/* Image Area */}
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image 
          src={service.image} 
          alt={service.title} 
          fill 
          priority={index === 0}
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Top-Right Arrow Button */}
        <div className="absolute top-8 right-8">
          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-gray-900 transition-all duration-500 transform group-hover:rotate-45 group-hover:bg-orange-500 group-hover:text-white cursor-pointer shadow-xl">
            <ArrowUpRight className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Bottom Content Block */}
      <div className="p-10 md:p-12 space-y-8 flex-1 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700 shadow-inner flex-shrink-0">
              {service.icon}
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-white tracking-tight leading-snug">
              {service.title}
            </h3>
          </div>
          <p className="text-gray-400 leading-relaxed font-light text-[15px] md:text-base">
            {service.description}
          </p>
        </div>
      </div>

      {/* Signature Hover Accent */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
    </motion.div>
  );
}
