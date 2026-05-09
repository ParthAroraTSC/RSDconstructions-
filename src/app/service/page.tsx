"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesListSection from "@/components/ServicesListSection";
import CtaSection from "@/components/CtaSection";
import WorkProcessSection from "@/components/WorkProcessSection";
import WhyUsSection from "@/components/WhyUsSection";
import ServicesHero from "@/components/ServicesHero";

export default function ServicePage() {
  return (
    <main className="flex min-h-screen flex-col items-stretch justify-between bg-white">
      {/* Navbar for Navigation */}
      <Navbar />

      {/* Services Hero block */}
      <ServicesHero />

      {/* Main Services Page Content */}
      <ServicesListSection />

      {/* Why Us Section */}
      <WhyUsSection />

      {/* Work Process Section */}
      <WorkProcessSection />

      {/* Final Call to Action */}
      <CtaSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
