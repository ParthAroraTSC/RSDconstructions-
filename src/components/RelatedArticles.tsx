"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Layers, Home, Lightbulb } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const relatedPosts = [
  {
    image: "/service-commercial.png", 
    date: "15 Jul 2025",
    category: "Interior Design",
    categoryIcon: Layers,
    title: "What's Coming in the future Building Code Updates?",
    description: "How modern construction techniques, sustainable practices, and smart technology are reshaping the building industry for a safer.",
  },
  {
    image: "/hero-engineer.png", 
    date: "15 Jul 2025",
    category: "Interior Design",
    categoryIcon: Layers,
    title: "The Importance of Safety Gear for Worker's",
    description: "Explore how modern construction techniques, sustainable practices, and smart technology are reshaping the building industry",
  },
  {
    image: "/hero-house.png", 
    date: "15 Jul 2025",
    category: "Home Renovation",
    categoryIcon: Home,
    title: "How to Control Costs During Building Design",
    description: "Explore how modern construction techniques, sustainable practices, and smart technology are reshaping the building industry building industry",
  },
];

export default function RelatedArticles() {
  return (
    <section className="w-full py-24 bg-[#F4F5F7]/30 border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-medium text-[#0A1A2F] tracking-tight"
          >
            Related Articles
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-[15px] leading-relaxed max-w-2xl"
          >
            Stay Informed with the Latest Trends, Tips, and News in the Construction Industry Our team of skilled professionals is
          </motion.p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedPosts.map((post, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col bg-white rounded-xl overflow-hidden group shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-200">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Content Box */}
              <div className="p-8 flex flex-col flex-grow">
                
                {/* Meta details */}
                <div className="flex items-center gap-6 text-[13px] font-medium text-gray-500 mb-4 tracking-wide">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" strokeWidth={2.5} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#0A1A2F]">
                    <post.categoryIcon className="w-4 h-4" strokeWidth={2.5} />
                    <span>{post.category}</span>
                  </div>
                </div>
                
                {/* Title */}
                <h3 className="text-[19px] font-semibold text-[#0A1A2F] leading-snug mb-3 hover:text-orange-500 transition-colors pointer-events-auto cursor-pointer">
                  {post.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-500 text-[14px] leading-relaxed mb-6 flex-grow">
                  {post.description}
                </p>

                {/* Read Blog Link */}
                <span className="text-[14px] font-semibold text-[#0A1A2F] flex items-center gap-2 hover:text-orange-500 transition-colors bg-transparent border-none p-0 cursor-pointer w-max uppercase tracking-wider">
                  Read Blog <ArrowRight className="w-4 h-4 ml-1" />
                </span>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
