"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const projects = [
  {
    id: 1,
    image: "/impact-1.png",
    title: "EcoBuild Residential Complex",
    description: "We built a smart, sustainable housing community combining renewable energy systems with natural materials — designed for both comfort and conservation.",
    stats: [
      { label: "Pages in Projects", value: "24+" },
      { label: "Retention Growth", value: "93%" },
    ]
  },
  {
    id: 2,
    image: "/impact-2.png",
    title: "Willow Heights Development",
    description: "Our team delivered a full-site residential build for Willow Heights — featuring optimized layouts, local materials, and family-friendly outdoor spaces.",
    stats: [
      { label: "Pages in Projects", value: "30+" },
      { label: "Retention Growth", value: "95%" },
    ]
  },
  {
    id: 3,
    image: "/impact-3.png",
    title: "Ridgewood Eco Villas",
    description: "A high-end residential project focused on off-grid living, passive cooling, and sustainable architecture — blending luxury with nature.",
    stats: [
      { label: "Pages in Projects", value: "26+" },
      { label: "Retention Growth", value: "91%" },
    ]
  }
];

export default function ImpactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <section 
      ref={containerRef} 
      className="relative w-full py-24 bg-white"
    >
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Static/Sticky Header */}
          <div className="w-full lg:w-[35%] lg:sticky lg:top-24 space-y-8">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tighter">
                Real Results <br />
                Real Impact
              </h2>
              <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light max-w-sm">
                Our journey has been marked by a relentless pursuit of excellence, a commitment to quality, and a passion for innovation.
              </p>
            </div>
            

          </div>

          {/* Right Side: Stacked Scroll Cards */}
          <div className="w-full lg:w-[65%] space-y-12">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ 
        duration: 0.8, 
        delay: 0.1,
        ease: [0.16, 1, 0.3, 1] // Custom ease-out expo
      }}
      className="group bg-[#F4F7F8] rounded-[3rem] p-8 md:p-12 transition-all duration-500 hover:shadow-2xl flex flex-col md:flex-row gap-10 border border-transparent hover:border-gray-200"
    >
      {/* Project Image */}
      <div className="w-full md:w-[42%] shrink-0">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
          <Image 
            src={project.image} 
            alt={project.title} 
            fill 
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 40vw, 30vw"
          />
        </div>
      </div>

      {/* Project Content */}
      <div className="flex-1 space-y-6 flex flex-col justify-center">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
          {project.title}
        </h3>
        <p className="text-gray-500 leading-relaxed font-light text-base md:text-lg">
          {project.description}
        </p>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-10 pt-10 border-t border-gray-200">
          {project.stats.map((stat, sIndex) => (
            <div key={sIndex} className="space-y-2">
              <p className="text-xs text-gray-400 font-bold uppercase tracking-[0.2em]">{stat.label}</p>
              <p className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tighter">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
