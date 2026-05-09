"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Layers, Home, Lightbulb } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    image: "/service-residential.png", 
    date: "15 Jul 2025",
    category: "Interior Design",
    categoryIcon: Layers,
    title: "5 Simple Ways to Strengthen Your Home's Foundation",
    description: "Explore how modern construction techniques, sustainable practices, and smart technology are reshaping the building industry stronger.",
  },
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
    description: "Explore how modern construction techniques, sustainable practices, and smart technology are reshaping the building industry stronger.",
  },
  {
    image: "/service-residential.png", 
    date: "15 Jul 2025",
    category: "Construction Tips",
    categoryIcon: Lightbulb,
    title: "The Journey of Transforming an Old House into New",
    description: "Explore how modern construction techniques, sustainable practices, and smart technology are reshaping the building industry",
  },
  {
    image: "/service-interior.png", 
    date: "15 Jul 2025",
    category: "Interior Design",
    categoryIcon: Layers,
    title: "Saving Energy on Construction Sites with Solar Panels",
    description: "How modern construction techniques, sustainable practices, and smart technology are reshaping the building industry for a safer",
  },
];

export default function BlogGrid({ 
  buttonText = "Next", 
  buttonLink = "/blog/page-2",
  showArrowLeft = false
}: { 
  buttonText?: string, 
  buttonLink?: string,
  showArrowLeft?: boolean
}) {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col items-start lg:items-center text-left lg:text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-medium text-[#0A1A2F] tracking-tight"
          >
            Construction Insights
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-[15px] leading-relaxed max-w-2xl lg:mx-auto"
          >
            Stay informed with the Latest Trends, Tips, and News in the Construction Industry. Our team of skilled professionals is dedicated to exceeding client.
          </motion.p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col bg-[#F4F5F7] rounded-xl overflow-hidden group shadow-sm hover:shadow-xl transition-shadow duration-300"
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

        {/* Generic Navigation Button */}
        <div className="flex justify-center mt-16">
          <Link href={buttonLink}>
            <motion.button 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold text-[14px] flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30 tracking-wide"
            >
              {showArrowLeft && <ArrowRight className="w-4 h-4 rotate-180" />}
              {buttonText}
              {!showArrowLeft && <ArrowRight className="w-4 h-4" />}
            </motion.button>
          </Link>
        </div>

      </div>
    </section>
  );
}
