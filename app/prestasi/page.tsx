"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, Medal, Award, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

interface Achievement {
  id: string; title: string; category: string; level: string; rank: string;
  studentNames: string[]; year: number; month: number; photo: string | null; description: string | null;
}

const levelColors: Record<string, string> = {
  Kecamatan: "bg-green-50 text-green-700 border-green-200",
  "Kota/Kabupaten": "bg-sky-50 text-sky-700 border-sky-200",
  Provinsi: "bg-blue-50 text-blue-700 border-blue-200",
  Nasional: "bg-amber-50 text-amber-700 border-amber-200",
  Internasional: "bg-purple-50 text-purple-700 border-purple-200",
};

const rankIcons: Record<string, React.ElementType> = { "Juara 1": Trophy, "Juara 2": Medal, "Juara 3": Award };
const months = ["", "Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const filters = ["Semua", "Akademik", "Non-Akademik"];
const levels = ["Semua", "Kecamatan", "Kota/Kabupaten", "Provinsi", "Nasional", "Internasional"];

const fallback: Achievement[] = [
  { id: "1", title: "Olimpiade Sains Nasional — Fisika", category: "Akademik", level: "Nasional", rank: "Juara 2", studentNames: ["Ahmad Fauzan"], year: 2025, month: 9, photo: "/news-1.jpg", description: "Meraih medali perak pada Olimpiade Sains Nasional bidang Fisika." },
  { id: "2", title: "Lomba Debat Bahasa Inggris", category: "Akademik", level: "Provinsi", rank: "Juara 1", studentNames: ["Siti Aisyah", "Dimas Prayoga", "Nadia Rahma"], year: 2025, month: 8, photo: "/news-2.jpg", description: "Juara pertama lomba debat bahasa Inggris tingkat provinsi." },
  { id: "3", title: "Kejuaraan Basket DBL", category: "Non-Akademik", level: "Kota/Kabupaten", rank: "Juara 1", studentNames: ["Tim Basket Putra"], year: 2025, month: 7, photo: "/news-3.jpg", description: "Meraih gelar juara DBL tingkat kota." },
  { id: "4", title: "Festival Paduan Suara", category: "Non-Akademik", level: "Provinsi", rank: "Juara 1", studentNames: ["Paduan Suara SMA BB"], year: 2025, month: 6, photo: "/gallery-5.jpg", description: "Juara pertama festival paduan suara antar-SMA." },
  { id: "5", title: "LKIR — Karya Ilmiah Remaja", category: "Akademik", level: "Nasional", rank: "Finalis", studentNames: ["Rizki Maulana", "Putri Ayu"], year: 2024, month: 11, photo: "/gallery-1.jpg", description: "Lolos sebagai finalis Lomba Karya Ilmiah Remaja Nasional." },
  { id: "6", title: "FLS2N Seni Tari", category: "Non-Akademik", level: "Provinsi", rank: "Juara 2", studentNames: ["Anisa Putri"], year: 2024, month: 10, photo: "/gallery-6.jpg", description: "Meraih juara 2 FLS2N cabang seni tari tingkat provinsi." },
  { id: "7", title: "Lomba Cerdas Cermat", category: "Akademik", level: "Kota/Kabupaten", rank: "Juara 1", studentNames: ["Tim CCA"], year: 2024, month: 5, photo: "/gallery-2.jpg", description: null },
  { id: "8", title: "Kompetisi Robotik", category: "Akademik", level: "Nasional", rank: "Juara 3", studentNames: ["Tim Robotik"], year: 2024, month: 8, photo: "/gallery-3.jpg", description: "Juara 3 kompetisi robotik tingkat nasional." },
  { id: "9", title: "Turnamen Voli Bupati Cup", category: "Non-Akademik", level: "Kota/Kabupaten", rank: "Juara 3", studentNames: ["Tim Voli Putri"], year: 2025, month: 4, photo: "/gallery-4.jpg", description: null },
  { id: "10", title: "Pramuka Jambore", category: "Non-Akademik", level: "Kecamatan", rank: "Juara 1", studentNames: ["Regu Garuda"], year: 2025, month: 3, photo: "/about.jpg", description: null },
  { id: "11", title: "MTQ Tingkat Kota", category: "Non-Akademik", level: "Kota/Kabupaten", rank: "Juara 2", studentNames: ["Fatimah Az-zahra"], year: 2025, month: 2, photo: "/news-1.jpg", description: "Juara 2 Musabaqah Tilawatil Quran tingkat kota." },
  { id: "12", title: "Olimpiade Matematika", category: "Akademik", level: "Internasional", rank: "Juara Harapan", studentNames: ["Budi Santoso"], year: 2024, month: 7, photo: "/news-2.jpg", description: "Meraih penghargaan juara harapan pada kompetisi matematika internasional." },
];

export default function PrestasiPage() {
  const [data, setData] = useState<Achievement[]>(fallback);
  const [catFilter, setCatFilter] = useState("Semua");
  const [levelFilter, setLevelFilter] = useState("Semua");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams();
    if (catFilter !== "Semua") params.set("category", catFilter);
    if (levelFilter !== "Semua") params.set("level", levelFilter);
    params.set("page", String(page));
    params.set("limit", "12");

    fetch(`/api/achievements?${params}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.data?.length > 0) { setData(d.data); setTotalPages(d.totalPages || 1); }
        else {
          let filtered = fallback;
          if (catFilter !== "Semua") filtered = filtered.filter((a) => a.category === catFilter);
          if (levelFilter !== "Semua") filtered = filtered.filter((a) => a.level === levelFilter);
          setData(filtered);
          setTotalPages(1);
        }
      })
      .catch(() => setData(fallback));
  }, [catFilter, levelFilter, page]);

  const totalPrestasi = data.length;
  const highlight = data[0];

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-[#0a1628] to-[#1B3A6B] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <p className="text-blue-300 text-sm font-semibold mb-2">Beranda / Prestasi</p>
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-3">Prestasi Sekolah</h1>
              <p className="text-blue-200/70 max-w-lg">Daftar pencapaian siswa-siswi SMA Bina Bangsa di berbagai kompetisi akademik dan non-akademik.</p>
            </div>
            <div className="flex gap-6">
              <div className="text-center"><p className="text-4xl font-bold text-[#C9A84C]">{totalPrestasi}+</p><p className="text-blue-200/70 text-sm">Total Prestasi</p></div>
              <div className="text-center"><p className="text-4xl font-bold text-[#C9A84C]">{data.filter((a) => a.level === "Nasional").length}</p><p className="text-blue-200/70 text-sm">Tingkat Nasional</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-[68px] z-30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex gap-2 flex-wrap">
              {filters.map((f) => (
                <button key={f} onClick={() => { setCatFilter(f); setPage(1); }} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${catFilter === f ? "bg-primary text-white shadow" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{f}</button>
              ))}
            </div>
            <div className="h-8 w-px bg-gray-200 hidden sm:block" />
            <div className="flex gap-2 flex-wrap">
              {levels.map((l) => (
                <button key={l} onClick={() => { setLevelFilter(l); setPage(1); }} className={`px-3 py-2 rounded-full text-xs font-semibold transition-all ${levelFilter === l ? "bg-accent text-white shadow" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{l}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          {data.length === 0 ? (
            <div className="text-center py-20"><Trophy size={48} className="text-gray-300 mx-auto mb-4" /><p className="text-gray-500">Belum ada data prestasi untuk filter ini.</p></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.map((a, i) => {
                const Icon = rankIcons[a.rank] || Award;
                return (
                  <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.04 }}>
                    <Link href={`/prestasi/${a.id}`} className="block bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                      <div className="relative h-48 overflow-hidden">
                        <Image src={a.photo || "/news-1.jpg"} alt={a.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                        <div className="absolute top-3 left-3 flex gap-2">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${levelColors[a.level] || "bg-gray-100 text-gray-600 border-gray-200"}`}>{a.level}</span>
                        </div>
                        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-primary">
                          <Icon size={14} className="text-[#C9A84C]" /> {a.rank}
                        </div>
                      </div>
                      <div className="p-5">
                        <span className="text-[10px] font-semibold text-gray-400 uppercase">{a.category} • {months[a.month]} {a.year}</span>
                        <h3 className="font-heading font-bold text-primary text-lg mt-1 mb-2 line-clamp-2 group-hover:text-accent transition-colors">{a.title}</h3>
                        <p className="text-gray-500 text-sm">{a.studentNames.join(", ")}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-12">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="p-2.5 rounded-xl bg-white border border-gray-200 text-gray-500 hover:border-primary disabled:opacity-30"><ChevronLeft size={18} /></button>
              <span className="text-sm text-gray-600">Halaman {page} / {totalPages}</span>
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-2.5 rounded-xl bg-white border border-gray-200 text-gray-500 hover:border-primary disabled:opacity-30"><ChevronRight size={18} /></button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
