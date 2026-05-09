"use client";

import { motion } from "framer-motion";
import { Maximize, BedDouble, Bath, Component } from "lucide-react";

const portfolioItems = [
  {
    image: "/service-commercial.png", // Reusing local image
    price: "$600,000",
    title: "Award-Winning High-Rise Residential Tower in Dubai",
    sqft: "4,500 sq. ft.",
    beds: "4 Bed",
    baths: "3 Bath",
  },
  {
    image: "/hero-house.png", 
    price: "$3,000,000",
    title: "Sustainable Green Building Project for John Wick",
    sqft: "4000 sqft",
    beds: "5 Bed",
    baths: "4 Bath",
  },
  {
    image: "/service-commercial.png", 
    price: "$2,500,000",
    title: "State-of-the-Art Commercial Building in New York",
    sqft: "115000 sqft",
    beds: "200 Rooms",
    baths: "2 Bath",
  },
  {
    image: "/service-interior.png", 
    price: "$350,000",
    title: "Development of open-plan living and dining areas",
    sqft: "1900 sqft",
    beds: "3 Bed",
    baths: "3 Bath",
  },
  {
    image: "/service-residential.png", 
    price: "$1,200,000",
    title: "Exclusive Waterfront Apartments: Oceanview Heights",
    sqft: "1800 sqft",
    beds: "3 Bed",
    baths: "2 Bath",
  },
  {
    image: "/service-commercial.png", 
    price: "$450,000",
    title: "Modern Luxury Residential Complex in California",
    sqft: "2500 sqft",
    beds: "4 Bed",
    baths: "3 Bath",
  },
];

export default function PortfolioGrid() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-medium text-[#0A1A2F]"
          >
            Real Results, Real Impact
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-[15px] leading-relaxed max-w-2xl mx-auto"
          >
            Our journey has been marked by a relentless pursuit of excellence, a commitment to quality, and a passion for innovation.
          </motion.p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col bg-[#F4F5F7] rounded-xl overflow-hidden group shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content Panel */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="mb-2">
                  <span className="text-sm font-medium text-gray-500">
                    {item.price}
                  </span>
                </div>
                
                <h3 className="text-lg md:text-[20px] font-semibold text-[#0A1A2F] leading-snug mb-6 flex-grow">
                  {item.title}
                </h3>
                
                {/* Stats / Features Row */}
                <div className="flex items-center gap-4 text-xs font-medium text-gray-500 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-1.5 flex-1 break-words">
                    <Maximize className="w-[14px] h-[14px] flex-shrink-0" />
                    <span className="truncate">{item.sqft}</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-1">
                    <BedDouble className="w-[14px] h-[14px] flex-shrink-0" />
                    <span className="truncate">{item.beds}</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-1">
                    <Bath className="w-[14px] h-[14px] flex-shrink-0" />
                    <span className="truncate">{item.baths}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
