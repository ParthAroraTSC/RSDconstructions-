import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import PortfolioHero from "@/components/PortfolioHero";

export const metadata = {
  title: 'Portfolio | RSD Constructions',
  description: 'View our architectural and construction project portfolio.',
}

export default function PortfolioPage() {
  return (
    <main className="flex min-h-screen flex-col items-stretch justify-between bg-white">
      {/* Navbar for Navigation */}
      <Navbar />

      {/* Hero Section */}
      <PortfolioHero />

      {/* Main Portfolio Page Content */}
      <PortfolioGrid />

      {/* Final Call to Action */}
      <CtaSection />

      {/* Global Footer matched to screenshot */}
      <Footer />
    </main>
  );
}
