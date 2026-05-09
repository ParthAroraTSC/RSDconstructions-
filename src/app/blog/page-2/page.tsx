import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import BlogGrid from "@/components/BlogGrid";

export const metadata = {
  title: 'Blog Page 2 | RSD Constructions',
  description: 'Page 2 of the RSD Constructions blog.',
}

export default function BlogPageTwo() {
  return (
    <main className="flex min-h-screen flex-col items-stretch justify-between bg-white">
      {/* Navbar for Navigation */}
      <Navbar />



      <BlogGrid 
        buttonText="Previous" 
        buttonLink="/blog" 
        showArrowLeft={true} 
      />

      {/* Final Call to Action */}
      <CtaSection />

      {/* Global Footer matched explicitly to the request */}
      <Footer />
    </main>
  );
}
