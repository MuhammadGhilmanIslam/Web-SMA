"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User, Tag, Share2, Link as LinkIcon, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Dummy content
const dummyContent = `
<p>Pendidikan merupakan pilar utama dalam membangun generasi muda yang tangguh dan berwawasan luas. Di SMA Bina Bangsa, kami selalu berupaya untuk memberikan pengalaman belajar yang tidak hanya berfokus pada akademik, tetapi juga pembentukan karakter.</p>

<p>Pada kesempatan kali ini, kami sangat bangga mengumumkan bahwa perwakilan siswa kami berhasil meraih juara pertama dalam ajang Olimpiade Sains Tingkat Nasional yang diselenggarakan pekan lalu di Jakarta.</p>

<h3>Persiapan yang Matang</h3>
<p>Keberhasilan ini tentunya tidak lepas dari persiapan yang matang. Tim olimpiade sekolah telah melakukan pelatihan intensif selama lebih dari enam bulan di bawah bimbingan guru-guru terbaik kami. Setiap sore sepulang sekolah, mereka menghabiskan waktu di laboratorium dan perpustakaan untuk mendalami materi.</p>

<img src="https://fastly.picsum.photos/id/119/800/400.jpg" alt="Ilustrasi Kegiatan" class="w-full rounded-2xl my-8 object-cover" />

<p>Kepala Sekolah SMA Bina Bangsa, Bapak Dr. H. Ahmad Fauzi, M.Pd., menyampaikan rasa syukurnya. "Ini adalah bukti bahwa siswa kita mampu bersaing di tingkat nasional jika diberikan fasilitas dan dukungan yang tepat. Kami berterima kasih kepada semua pihak yang telah mendukung," ujarnya.</p>

<blockquote>
"Prestasi bukanlah akhir dari segalanya, melainkan awal untuk meraih mimpi yang lebih tinggi lagi." - Tim Olimpiade SMA Bina Bangsa
</blockquote>

<p>Ke depannya, sekolah akan terus meningkatkan program pembinaan untuk mencetak lebih banyak lagi siswa berprestasi. Kami juga berencana mengirimkan delegasi untuk mengikuti kompetisi tingkat internasional pada akhir tahun ini.</p>

<p>Mari kita terus dukung dan doakan yang terbaik untuk kemajuan pendidikan di SMA Bina Bangsa!</p>
`;

export default function BeritaDetailClient({ slug }: { slug: string }) {
  const [currentUrl, setCurrentUrl] = useState("");
  
  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  // Mock data based on slug
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  const category = slug.includes("prestasi") ? "Prestasi" : slug.includes("pengumuman") ? "Pengumuman" : "Berita";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    alert("Link berhasil disalin!");
  };

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            
            {/* ── Header ───────────────────────────────── */}
            <div className="mb-10">
              <Link href="/berita" className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors mb-6 text-sm">
                <ChevronRight size={16} className="rotate-180 mr-1" /> Kembali ke Berita
              </Link>
              
              <div className="mb-4">
                <span className="bg-accent/10 text-accent font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full">
                  {category}
                </span>
              </div>
              
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                {title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 border-b border-gray-200 pb-6">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-primary" />
                  <span className="font-medium text-gray-700">Admin Humas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-primary" />
                  <span>15 Juli 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag size={16} className="text-primary" />
                  <span>Nasional, Prestasi</span>
                </div>
              </div>
            </div>

            {/* ── Thumbnail ────────────────────────────── */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-lg mb-12"
            >
              <Image 
                src="https://fastly.picsum.photos/id/20/1200/600.jpg" 
                alt={title} 
                fill 
                className="object-cover"
                unoptimized
              />
            </motion.div>

            {/* ── Content & Share ──────────────────────── */}
            <div className="flex flex-col md:flex-row gap-10">
              
              {/* Share Sidebar */}
              <div className="md:w-24 shrink-0 flex md:flex-col gap-4 items-start pt-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest hidden md:block mb-2">Bagikan</span>
                <button onClick={handleCopyLink} className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-colors shadow-sm">
                  <LinkIcon size={18} />
                </button>
                <a href={`https://wa.me/?text=${title} - ${currentUrl}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white hover:border-green-600 transition-colors shadow-sm">
                  <Share2 size={18} />
                </a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href={`https://twitter.com/intent/tweet?text=${title}&url=${currentUrl}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-sky-500 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-colors shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                </a>
              </div>

              {/* Rich Text Content */}
              <article className="prose prose-lg prose-blue max-w-none text-gray-700 w-full prose-headings:font-heading prose-headings:text-primary prose-a:text-accent hover:prose-a:text-primary prose-img:rounded-2xl" dangerouslySetInnerHTML={{ __html: dummyContent }} />
            </div>

            {/* ── Related News ─────────────────────────── */}
            <div className="mt-20 pt-12 border-t border-gray-200">
              <h3 className="font-heading text-2xl font-bold text-gray-900 mb-8">Berita Terkait</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <Link href={`/berita/berita-terkait-${i}`} key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 block hover:-translate-y-1 transition-all duration-300">
                    <div className="relative h-40 overflow-hidden">
                      <Image src={`https://fastly.picsum.photos/id/${i + 50}/600/400.jpg`} alt={`Related ${i}`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-bold text-accent mb-2 block uppercase tracking-wider">Berita</span>
                      <h4 className="font-bold text-gray-800 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                        Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 Telah Dibuka
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
