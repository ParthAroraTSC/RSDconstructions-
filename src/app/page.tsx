import BlogSection from "@/components/BlogSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ImpactSection from "@/components/ImpactSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TrustSection from "@/components/TrustSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-stretch justify-between">
      {/* High-Fidelity Hero & Navbar */}
      <HeroSection />

      {/* Trust & Authority Section */}
      <TrustSection />

      {/* Services Section - The Foundation of Excellence */}
      <ServicesSection />

      {/* Impact Section - Our Work & Stats */}
      <ImpactSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Blog Insights Section */}
      <BlogSection />

      {/* CTA Section */}
      <CtaSection />

      {/* Footer Section */}
      <Footer />
    </main>
  );
}
