"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowRight, MessageSquare, Clock, Globe } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-stretch bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 bg-white shrink text-center">
        <div className="max-w-[1440px] mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h1 className="text-6xl md:text-8xl font-semibold text-[#0A1A2F] tracking-tight">
              Get In Touch
            </h1>
            <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Our journey has been marked by a relentless pursuit of excellence, a commitment to quality, and a passion for innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Card */}
      <section className="py-24 px-6 bg-[#F8F9FA]">
        <div className="max-w-[1240px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[40px] p-8 md:p-16 shadow-xl shadow-gray-200/50"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Left Column: Info */}
              <div className="lg:col-span-5 space-y-12">
                <div className="space-y-6">
                  <h2 className="text-4xl font-semibold text-[#0A1A2F]">Send us a Message</h2>
                  <p className="text-gray-500 text-lg leading-relaxed max-w-md">
                    Connecting with RSD Constructions is the first step towards achieving your home improvement dreams.
                  </p>
                </div>

                <div className="space-y-10 pt-8">
                  {[
                    { icon: Mail, label: "Email", value: "hello@rsd-constructions.com" },
                    { icon: Phone, label: "Phone", value: "+1 (234) 567-8900" },
                    { icon: MapPin, label: "Address", value: "123 Construction Way, Suite 500, New York, NY 10001" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-6 group">
                      <div className="w-14 h-14 bg-[#F2EDE8] rounded-full flex items-center justify-center shrink-0">
                        <item.icon className="w-6 h-6 text-[#9A7B55]" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-semibold text-[#081C3D] text-sm uppercase tracking-widest opacity-50">{item.label}</p>
                        <p className="text-[#081C3D] font-semibold text-lg">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0A1A2F] px-1">Full Name</label>
                    <input type="text" placeholder="Full Name" className="w-full bg-[#F8F9FA] border border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0A1A2F] px-1">Email</label>
                    <input type="email" placeholder="Email" className="w-full bg-[#F8F9FA] border border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0A1A2F] px-1">Location</label>
                    <input type="text" placeholder="Location" className="w-full bg-[#F8F9FA] border border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0A1A2F] px-1">Phone Number</label>
                    <input type="tel" placeholder="xxx xxx xxx" className="w-full bg-[#F8F9FA] border border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition-colors" />
                  </div>
                </div>

                <div className="space-y-6 mt-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0A1A2F] px-1">Project Name</label>
                    <input type="text" placeholder="Project Name" className="w-full bg-[#F8F9FA] border border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0A1A2F] px-1">Project Budget</label>
                    <select className="w-full bg-[#F8F9FA] border border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition-colors appearance-none cursor-pointer">
                      <option>Select Budget</option>
                      <option>$10k - $50k</option>
                      <option>$50k - $100k</option>
                      <option>$100k+</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0A1A2F] px-1">Message</label>
                    <textarea rows={4} placeholder="Message" className="w-full bg-[#F8F9FA] border border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition-colors resize-none" />
                  </div>
                  <button className="w-full bg-[#FF7A00] text-white py-4 rounded-xl font-semibold text-lg hover:bg-[#E66E00] transition-colors shadow-lg shadow-orange-500/20">
                    Submit
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>


      {/* FAQ Section */}
      <FaqSection />

      {/* CTA Section */}
      <CtaSection />

      <Footer />
    </main>
  );
}
