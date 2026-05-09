import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import BlogGrid from "@/components/BlogGrid";

export const metadata = {
  title: 'Blog | RSD Constructions',
  description: 'Read the latest news and insights from RSD Constructions.',
}

export default function BlogPage() {
  return (
    <main className="flex min-h-screen flex-col items-stretch justify-between bg-white">
      {/* Navbar for Navigation */}
      <Navbar />

      {/* Main Blog Page Content */}
      <BlogGrid />

      {/* Final Call to Action */}
      <CtaSection />

      {/* Global Footer matched to screenshot */}
      <Footer />
    </main>
  );
}
