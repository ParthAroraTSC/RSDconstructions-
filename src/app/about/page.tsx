"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustSection from "@/components/TrustSection";
import ImpactSection from "@/components/ImpactSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TeamSection from "@/components/TeamSection";
import StorySection from "@/components/StorySection";
import AboutHero from "@/components/AboutHero";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-stretch justify-between bg-white">
      <Navbar />

      {/* About Hero Section */}
      <AboutHero />

      {/* 1. The Story Blocks (Passion & Mission) */}
      <StorySection />

      {/* 2. Trust & Authority (Social Proof / Years) */}
      <TrustSection />
      
      {/* 3. Team Section (Experts) */}
      <TeamSection />

      {/* 4. Testimonials (Client Voices) */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
