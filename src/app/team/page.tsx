"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, ArrowRight } from "lucide-react";

const team = [
  {
    name: "John Miller",
    role: "Chief Architect",
    image: "/team_john_miller_1775061622689.png",
    bio: "With over 20 years of experience, John leads our architectural vision with a focus on sustainable and modern design."
  },
  {
    name: "Sarah Chen",
    role: "Senior Civil Engineer",
    image: "/testimonial-avatar-2.png",
    bio: "Sarah ensures structural integrity and innovation in every project she oversees."
  },
  {
    name: "Michael Ross",
    role: "Project Director",
    image: "/testimonial-avatar.png",
    bio: "Michael is the driving force behind our largest commercial developments, ensuring precision and timely delivery."
  },
  {
    name: "David Wilson",
    role: "Lead Site Supervisor",
    image: "/hero-engineer.png",
    bio: "David's hands-on approach ensures that every site operates at peak efficiency and safety."
  },
  {
    name: "Emily Davis",
    role: "Interior Design Lead",
    image: "/service-interior.png",
    bio: "Emily transforms spaces into experiences, blending aesthetic beauty with functional excellence."
  },
  {
    name: "Robert Taylor",
    role: "Construction Manager",
    image: "/service-residential.png",
    bio: "Robert manages our residential portfolio with a commitment to quality craftsmanship and client satisfaction."
  }
];

export default function TeamPage() {
  return (
    <main className="flex min-h-screen flex-col items-stretch bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-semibold text-[#0A1A2F] tracking-tight leading-[0.9]"
          >
            Join Our Team
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed"
          >
            At RSD Constructions, we value talent and innovation. Explore career opportunities and advance your professional journey with us.
          </motion.p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="pb-24 px-6 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "James Miller", role: "Project Manager", img: "/team_john_miller_1775061622689.png" },
              { name: "Sarah Lopez", role: "Structural Engineer", img: "/testimonial-avatar-2.png" },
              { name: "Ethan Davis", role: "Site Supervisor", img: "/hero-engineer.png" },
              { name: "Emily Chen", role: "Architect", img: "/testimonial-avatar.png" },
              { name: "Carlos Rivera", role: "Equipment Operator", img: "/carlos-operator.png" },
              { name: "Olivia Taylor", role: "Safety Officer", img: "/olivia-safety.png" },
              { name: "Michael O'Brien", role: "Masonry Specialist", img: "/michael-masonry.png" },
              { name: "Priya Patel", role: "Electrical Engineer", img: "/priya-electrical.png" }
            ].map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group flex flex-col bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image 
                    src={member.img} 
                    alt={member.name} 
                    fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>
                <div className="p-8 text-center space-y-1">
                  <h3 className="text-[20px] font-semibold text-[#0A1A2F]">
                    {member.name}
                  </h3>
                  <p className="text-gray-400 font-medium text-sm">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <CtaSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
