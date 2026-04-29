"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

const categories = [
  "Semua",
  "Kegiatan Belajar",
  "Olahraga",
  "Ekstrakurikuler",
  "Prestasi",
  "Wisuda",
];

// Generate 20 dummy photos from picsum
const generateGalleryData = () => {
  const data = [];
  const cats = categories.slice(1); // Exclude "Semua"
  for (let i = 1; i <= 20; i++) {
    // randomize width/height to simulate masonry
    const width = 800;
    const height = Math.floor(Math.random() * 400) + 600; // between 600 and 1000
    const cat = cats[i % cats.length];
    data.push({
      id: i,
      src: `https://fastly.picsum.photos/id/${i + 10}/800/${height}.jpg`,
      alt: `${cat} ${i}`,
      category: cat,
      width,
      height,
    });
  }
  return data;
};

const galleryData = generateGalleryData();

export default function GaleriClient() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [lbOpen, setLbOpen] = useState(false);
  const [lbIdx, setLbIdx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(8);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial loading skeleton
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "Semua") return galleryData;
    return galleryData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visiblePhotos = filtered.slice(0, visibleCount);

  const handleCategoryChange = (cat: string) => {
    setIsLoading(true);
    setActiveCategory(cat);
    setVisibleCount(8); // reset visible count on category change
    setTimeout(() => setIsLoading(false), 400);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  const openLightbox = (photoIndex: number) => {
    setLbIdx(photoIndex);
    setLbOpen(true);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <PageHero
        title="Galeri"
        subtitle="Dokumentasi momen-momen terbaik dan kegiatan seru di SMA Bina Bangsa."
        breadcrumbs={[{ label: "Galeri" }]}
      />

      <section className="py-16 md:py-20 bg-gray-50 flex-grow">
        <div className="container mx-auto px-4 md:px-6">
          {/* ── Filters ─────────────────────────── */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* ── Masonry Grid ─────────────────────── */}
          {isLoading ? (
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-xl" style={{ height: `${Math.random() * 200 + 200}px` }} />
              ))}
            </div>
          ) : visiblePhotos.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg">Tidak ada foto dalam kategori ini.</p>
            </div>
          ) : (
            <motion.div layout className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              <AnimatePresence mode="popLayout">
                {visiblePhotos.map((photo, i) => (
                  <motion.div
                    key={photo.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="break-inside-avoid"
                  >
                    <div
                      className="relative rounded-xl overflow-hidden group cursor-pointer"
                      onClick={() => openLightbox(i)}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center p-4">
                          <span className="bg-accent text-white text-xs font-bold px-2 py-1 rounded-full mb-2 inline-block">
                            {photo.category}
                          </span>
                          <p className="text-white font-medium text-sm drop-shadow-md">{photo.alt}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── Load More ────────────────────────── */}
          {!isLoading && visiblePhotos.length < filtered.length && (
            <div className="mt-12 text-center">
              <button
                onClick={handleLoadMore}
                className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-full transition-colors shadow-lg"
              >
                Muat Lebih Banyak
              </button>
            </div>
          )}
        </div>
      </section>

      <Lightbox
        open={lbOpen}
        close={() => setLbOpen(false)}
        index={lbIdx}
        slides={visiblePhotos.map((p) => ({ src: p.src, alt: p.alt }))}
      />

      <Footer />
    </main>
  );
}
