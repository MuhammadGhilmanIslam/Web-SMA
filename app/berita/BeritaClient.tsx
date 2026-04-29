"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, User, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

// ── Dummy Data ───────────────────────────────────────
const categories = ["Semua", "Pengumuman", "Prestasi", "Kegiatan", "Akademik"];
const tags = ["Olimpiade", "Ekskul", "Kurikulum", "Siswa", "Guru", "SNBP", "Beasiswa"];

const allNews = Array.from({ length: 25 }).map((_, i) => {
  const cat = categories[Math.floor(Math.random() * (categories.length - 1)) + 1];
  return {
    id: i + 1,
    title: `Berita ${cat} Sekolah ke-${i + 1} yang Sangat Menginspirasi`,
    slug: `berita-${cat.toLowerCase()}-sekolah-ke-${i + 1}`,
    excerpt: "Ini adalah contoh ringkasan berita yang mendeskripsikan secara singkat isi artikel agar pembaca tertarik untuk membacanya lebih lanjut.",
    category: cat,
    date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
    author: "Admin Humas",
    image: `https://fastly.picsum.photos/id/${i + 100}/800/500.jpg`,
    tags: [tags[Math.floor(Math.random() * tags.length)], tags[Math.floor(Math.random() * tags.length)]]
  };
}).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // Sort by newest

const popularNews = allNews.slice(0, 4);

export default function BeritaClient() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter logic
  const filteredNews = useMemo(() => {
    let result = allNews;
    
    if (activeCategory !== "Semua") {
      result = result.filter(n => n.category === activeCategory);
    }
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(n => 
        n.title.toLowerCase().includes(q) || 
        n.excerpt.toLowerCase().includes(q)
      );
    }
    
    return result;
  }, [activeCategory, searchQuery]);

  // Pagination logic
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const currentItems = filteredNews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <PageHero
        title="Berita & Pengumuman"
        subtitle="Dapatkan informasi terbaru mengenai kegiatan, prestasi, dan pengumuman penting dari sekolah."
        breadcrumbs={[{ label: "Berita" }]}
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* ── Main Content (Grid) ───────────────────── */}
            <div className="lg:w-2/3 xl:w-3/4">
              
              {/* Search Mobile (Visible only on mobile/tablet) */}
              <div className="lg:hidden mb-8">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Cari berita..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                </div>
              </div>

              {/* Grid Berita */}
              {currentItems.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="text-gray-400" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Tidak ada berita ditemukan</h3>
                  <p className="text-gray-500">Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
                  <button 
                    onClick={() => {setSearchQuery(""); setActiveCategory("Semua");}}
                    className="mt-6 text-primary font-semibold hover:text-accent transition-colors"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <AnimatePresence mode="popLayout">
                    {currentItems.map((news) => (
                      <motion.div
                        key={news.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                        className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 flex flex-col h-full transition-all duration-300 hover:-translate-y-1"
                      >
                        <Link href={`/berita/${news.slug}`} className="relative h-56 md:h-64 overflow-hidden block">
                          <Image src={news.image} alt={news.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" unoptimized />
                          <div className="absolute top-4 left-4">
                            <span className="bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                              {news.category}
                            </span>
                          </div>
                        </Link>
                        <div className="p-6 flex flex-col flex-grow">
                          <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                            <span className="flex items-center gap-1.5"><Calendar size={14} /> {news.date}</span>
                            <span className="flex items-center gap-1.5"><User size={14} /> {news.author}</span>
                          </div>
                          <Link href={`/berita/${news.slug}`} className="block group-hover:text-primary transition-colors">
                            <h3 className="font-heading font-bold text-xl text-gray-900 leading-snug mb-3 line-clamp-2">
                              {news.title}
                            </h3>
                          </Link>
                          <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                            {news.excerpt}
                          </p>
                          <Link href={`/berita/${news.slug}`} className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:text-accent transition-colors mt-auto w-max">
                            Baca Selengkapnya <ChevronRight size={16} />
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-500 disabled:opacity-50 hover:bg-gray-100 transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => handlePageChange(i + 1)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-colors ${
                        currentPage === i + 1
                          ? "bg-primary text-white shadow-md"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-500 disabled:opacity-50 hover:bg-gray-100 transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>

            {/* ── Sidebar ───────────────────────────────── */}
            <aside className="lg:w-1/3 xl:w-1/4 space-y-8">
              
              {/* Search (Desktop) */}
              <div className="hidden lg:block bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="font-heading font-bold text-primary mb-4">Pencarian</h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Cari berita..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-sm"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="font-heading font-bold text-primary mb-4 pb-4 border-b border-gray-100">Kategori</h4>
                <ul className="space-y-2">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button
                        onClick={() => handleCategoryChange(cat)}
                        className={`w-full text-left flex justify-between items-center px-3 py-2.5 rounded-lg text-sm transition-colors ${
                          activeCategory === cat
                            ? "bg-primary/5 text-primary font-bold"
                            : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                        }`}
                      >
                        <span>{cat}</span>
                        <ChevronRight size={14} className={activeCategory === cat ? "text-primary" : "text-gray-300"} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Popular News */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="font-heading font-bold text-primary mb-4 pb-4 border-b border-gray-100">Berita Populer</h4>
                <div className="space-y-5">
                  {popularNews.map((news) => (
                    <Link href={`/berita/${news.slug}`} key={news.id} className="group flex gap-4 items-start">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                        <Image src={news.image} alt={news.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" unoptimized />
                      </div>
                      <div>
                        <h5 className="font-bold text-gray-800 text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 mb-1.5">
                          {news.title}
                        </h5>
                        <span className="text-xs text-gray-500">{news.date}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="font-heading font-bold text-primary mb-4 pb-4 border-b border-gray-100">Tag Populer</h4>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-100 text-xs text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer">
                      <Tag size={12} /> {tag}
                    </span>
                  ))}
                </div>
              </div>

            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
