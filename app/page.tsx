import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsBanner from "@/components/StatsBanner";
import AboutSection from "@/components/AboutSection";
import ProgramSection from "@/components/ProgramSection";
import NewsSection from "@/components/NewsSection";
import GallerySection from "@/components/GallerySection";
import TestimonialSection from "@/components/TestimonialSection";
import PPDBSection from "@/components/PPDBSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col relative">
      <Navbar />
      <HeroSection />
      <StatsBanner />
      <AboutSection />
      <ProgramSection />
      <NewsSection />
      <GallerySection />
      <TestimonialSection />
      <PPDBSection />
      <Footer />
    </main>
  );
}
